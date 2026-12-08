import {
  LIMITS,
  buildSystemPrompt,
  clientIp,
  corsHeaders,
  createRateLimiter,
  extractReply,
  isLocalHost,
  pullSseEvents,
  readSupportEmail,
  resolveApiBase,
  resolveModel,
  resolveOrigin,
  validateChatRequest,
} from "./chat.mjs";

const limiter = createRateLimiter();

const encoder = new TextEncoder();

export default {
  fetch(request, env) {
    return handleRequest(request, env);
  },
};

export async function handleRequest(request, env, deps = {}) {
  const url = new URL(request.url);
  if (url.pathname !== "/api/chat") {
    if (env.ASSETS?.fetch) return env.ASSETS.fetch(request);
    return new Response("Not found", { status: 404 });
  }

  const origin = resolveOrigin(request, env);
  if (origin.present && !origin.allowed) {
    return json({ error: "origin_not_allowed" }, 403, { Vary: "Origin" });
  }
  const cors = corsHeaders(origin.value);

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: cors });
  }
  if (request.method !== "POST") {
    return json({ error: "method_not_allowed" }, 405, { ...cors, Allow: "POST, OPTIONS" });
  }

  const limits = isLocalHost(url.hostname)
    ? { perIp: 100, windowMs: LIMITS.perIpWindowMs, globalPerMinute: 300 }
    : { perIp: LIMITS.perIp, windowMs: LIMITS.perIpWindowMs, globalPerMinute: LIMITS.globalPerMinute };
  const gate = deps.limiter || limiter;
  if (!gate.check(clientIp(request), limits)) {
    return json({ error: "rate_limited" }, 429, { ...cors, "Retry-After": "60" });
  }

  const declared = Number(request.headers.get("Content-Length") || 0);
  if (Number.isFinite(declared) && declared > LIMITS.maxBodyBytes) {
    return json({ error: "payload_too_large" }, 413, cors);
  }

  let raw;
  try {
    raw = await readLimitedBody(request, LIMITS.maxBodyBytes);
  } catch (error) {
    if (error?.code === "payload_too_large") return json({ error: "payload_too_large" }, 413, cors);
    return json({ error: "invalid_json" }, 400, cors);
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "invalid_json" }, 400, cors);
  }

  const parsed = validateChatRequest(body);
  if (!parsed.ok) return json({ error: parsed.error }, parsed.status, cors);

  if (!env.XAI_API_KEY) {
    return json({ error: "not_configured" }, 503, cors);
  }

  let knowledge;
  let template;
  let configRaw;
  try {
    const readAsset = deps.readAsset || ((pathname) => readAssetFile(request, env, pathname));
    [knowledge, template, configRaw] = await Promise.all([
      readAsset("/support/knowledge.md"),
      readAsset("/support/system-prompt.md"),
      readAsset("/support/config.json"),
    ]);
  } catch {
    return json({ error: "knowledge_unavailable" }, 500, cors);
  }

  let config;
  try {
    config = JSON.parse(configRaw);
  } catch {
    return json({ error: "knowledge_unavailable" }, 500, cors);
  }

  const system = buildSystemPrompt({
    template,
    knowledge,
    supportEmail: readSupportEmail(config),
    pageLanguage: parsed.lang,
  });
  const model = resolveModel(env.XAI_MODEL);
  const apiBase = resolveApiBase(env.XAI_API_BASE);
  const fetchImpl = deps.fetchImpl || fetch;

  let upstream;
  try {
    upstream = await fetchImpl(`${apiBase}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.XAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        stream: parsed.stream,
        messages: [{ role: "system", content: system }, ...parsed.messages],
      }),
      signal: AbortSignal.timeout(30000),
    });
  } catch {
    return json({ error: "upstream_error" }, 502, cors);
  }

  if (!upstream.ok) {
    return json({ error: "upstream_error" }, 502, cors);
  }

  const contentType = upstream.headers.get("Content-Type") || "";
  if (!parsed.stream) {
    let payload;
    try {
      payload = await upstream.json();
    } catch {
      return json({ error: "upstream_error" }, 502, cors);
    }
    return json({ reply: extractReply(payload) }, 200, cors);
  }

  if (!contentType.includes("text/event-stream")) {
    let payload;
    try {
      payload = await upstream.json();
    } catch {
      return json({ error: "upstream_error" }, 502, cors);
    }
    const reply = extractReply(payload);
    const stream = new ReadableStream({
      start(controller) {
        writeEvent(controller, reply ? { delta: reply } : { done: true });
        if (reply) writeEvent(controller, { done: true });
        controller.close();
      },
    });
    return streamResponse(stream, cors);
  }

  return streamResponse(transformSse(upstream.body), cors);
}

async function readAssetFile(request, env, pathname) {
  if (!env.ASSETS?.fetch) throw new Error("no assets binding");
  const assetUrl = new URL(request.url);
  assetUrl.pathname = pathname;
  assetUrl.search = "";
  assetUrl.hash = "";
  const response = await env.ASSETS.fetch(new Request(assetUrl.toString(), { method: "GET" }));
  if (!response.ok) throw new Error(`asset ${pathname} ${response.status}`);
  return response.text();
}

async function readLimitedBody(request, maxBytes) {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks = [];
  let received = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      received += value.byteLength;
      if (received > maxBytes) {
        await reader.cancel();
        const error = new Error("payload_too_large");
        error.code = "payload_too_large";
        throw error;
      }
      chunks.push(value);
    }
  } catch (error) {
    if (error?.code !== "payload_too_large") reader.cancel().catch(() => {});
    throw error;
  }
  const bytes = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

function transformSse(body) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let sentDone = false;

  return new ReadableStream({
    async pull(controller) {
      try {
        while (true) {
          const { value, done } = await reader.read();
          buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
          const pulled = pullSseEvents(buffer, { flush: done });
          buffer = pulled.rest;
          let emitted = false;
          for (const event of pulled.events) {
            if (event.delta) {
              writeEvent(controller, { delta: event.delta });
              emitted = true;
            }
            if (event.done && !sentDone) {
              sentDone = true;
              writeEvent(controller, { done: true });
              emitted = true;
            }
          }
          if (done) {
            if (!sentDone) writeEvent(controller, { done: true });
            controller.close();
            return;
          }
          if (emitted) return;
        }
      } catch {
        writeEvent(controller, { error: "upstream_error" });
        controller.close();
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });
}

function writeEvent(controller, payload) {
  controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
}

function streamResponse(stream, cors) {
  return new Response(stream, {
    status: 200,
    headers: {
      ...cors,
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...headers,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
