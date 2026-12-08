export const LIMITS = {
  maxMessageChars: 2000,
  maxMessages: 16,
  maxTotalChars: 12000,
  maxBodyChars: 48000,
  maxKnowledgeChars: 60000,
  perIp: 8,
  perIpWindowMs: 10 * 60 * 1000,
  globalPerMinute: 30,
};

const LANGUAGE = /^[a-z]{2}(-[a-z]{2})?$/i;
const MODEL_NAME = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,63}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PRODUCTION_ORIGINS = new Set([
  "https://idroot.org",
  "https://www.idroot.org",
]);

export function validateChatRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, status: 400, error: "invalid_json" };
  }
  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return { ok: false, status: 400, error: "empty_conversation" };
  }
  if (body.messages.length > LIMITS.maxMessages) {
    return { ok: false, status: 400, error: "history_too_long" };
  }

  const messages = [];
  let total = 0;
  for (const message of body.messages) {
    if (!message || typeof message !== "object" || Array.isArray(message)) {
      return { ok: false, status: 400, error: "invalid_message" };
    }
    if (message.role !== "user" && message.role !== "assistant") {
      return { ok: false, status: 400, error: "invalid_role" };
    }
    if (typeof message.content !== "string") {
      return { ok: false, status: 400, error: "invalid_message" };
    }
    const content = message.content.replace(/\u0000/g, "").trim();
    if (!content) return { ok: false, status: 400, error: "empty_message" };
    if (content.length > LIMITS.maxMessageChars) {
      return { ok: false, status: 400, error: "message_too_long" };
    }
    total += content.length;
    if (total > LIMITS.maxTotalChars) {
      return { ok: false, status: 400, error: "history_too_long" };
    }
    messages.push({ role: message.role, content });
  }

  if (messages[messages.length - 1].role !== "user") {
    return { ok: false, status: 400, error: "last_message_must_be_user" };
  }

  let lang = "";
  if (typeof body.lang === "string" && LANGUAGE.test(body.lang.trim())) {
    lang = body.lang.trim().toLowerCase();
  }

  return { ok: true, messages, lang, stream: body.stream !== false };
}

export function createRateLimiter({ now = () => Date.now() } = {}) {
  const buckets = new Map();
  const globalHits = [];

  return {
    check(ip, { perIp, windowMs, globalPerMinute }) {
      const time = now();
      const window = windowMs ?? LIMITS.perIpWindowMs;
      while (globalHits.length && time - globalHits[0] > 60_000) globalHits.shift();
      if (globalHits.length >= globalPerMinute) return false;

      let bucket = buckets.get(ip);
      if (!bucket || time - bucket.start >= window) {
        bucket = { start: time, count: 0 };
        buckets.set(ip, bucket);
      }
      if (bucket.count >= perIp) return false;

      bucket.count += 1;
      globalHits.push(time);

      if (buckets.size > 4000) {
        for (const [key, value] of buckets) {
          if (time - value.start >= window) buckets.delete(key);
        }
      }
      return true;
    },
  };
}

export function readSupportEmail(config) {
  const email = config && typeof config.supportEmail === "string" ? config.supportEmail.trim() : "";
  return EMAIL.test(email) ? email : "";
}

export function buildSystemPrompt({ template, knowledge, supportEmail, pageLanguage }) {
  const email =
    supportEmail ||
    "not configured — tell the visitor the human contact email is missing from support/config.json";
  let body = typeof knowledge === "string" ? knowledge : "";
  let truncation = "";
  if (body.length > LIMITS.maxKnowledgeChars) {
    body = body.slice(0, LIMITS.maxKnowledgeChars);
    truncation =
      "\n\nThe knowledge document was truncated because it exceeded the size limit. Treat anything beyond the cut as unknown.";
  }

  const source = typeof template === "string" ? template : "";
  let prompt;
  if (source.includes("{{KNOWLEDGE}}")) {
    prompt = source
      .split("{{KNOWLEDGE}}")
      .map((part) => part.replaceAll("{{SUPPORT_EMAIL}}", email))
      .join(body);
  } else {
    prompt = `${source.replaceAll("{{SUPPORT_EMAIL}}", email)}\n\nKnowledge document:\n\n${body}`;
  }
  prompt += truncation;
  if (pageLanguage) {
    prompt += `\n\nPage language hint: ${pageLanguage}. Reply in the language of the visitor's latest message. Use this hint only when that language is unclear.`;
  }
  return prompt;
}

export function resolveModel(value) {
  const fallback = "grok-4.20-0309-non-reasoning";
  if (typeof value !== "string") return fallback;
  const model = value.trim();
  return MODEL_NAME.test(model) ? model : fallback;
}

export function resolveApiBase(value) {
  const fallback = "https://api.x.ai/v1";
  if (!value) return fallback;
  let url;
  try {
    url = new URL(String(value));
  } catch {
    return fallback;
  }
  if (url.username || url.password) return fallback;
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (url.protocol === "https:" || (url.protocol === "http:" && local)) {
    return url.toString().replace(/\/$/, "");
  }
  return fallback;
}

export function clientIp(request) {
  const header = request.headers.get("CF-Connecting-IP");
  if (header && header.trim() && header.length < 80) return header.trim();
  return "unknown";
}

export function isLocalHost(hostname) {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

export function resolveOrigin(request, env) {
  const origin = request.headers.get("Origin");
  if (!origin) return { present: false, allowed: true, value: null };

  const extra = String(env?.ALLOWED_ORIGINS || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const host = new URL(request.url).hostname;
  const localOrigin = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(origin);
  const allowed =
    PRODUCTION_ORIGINS.has(origin) || extra.includes(origin) || (isLocalHost(host) && localOrigin);

  return { present: true, allowed, value: allowed ? origin : null };
}

export function corsHeaders(origin) {
  const headers = { Vary: "Origin" };
  if (!origin) return headers;
  headers["Access-Control-Allow-Origin"] = origin;
  headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
  headers["Access-Control-Allow-Headers"] = "Content-Type";
  headers["Access-Control-Max-Age"] = "86400";
  return headers;
}

export function parseSseBlock(block) {
  const events = [];
  for (const line of block.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) continue;
    const data = trimmed.slice(5).trim();
    if (!data) continue;
    if (data === "[DONE]") {
      events.push({ done: true });
      continue;
    }
    try {
      const json = JSON.parse(data);
      const delta = json.choices?.[0]?.delta?.content;
      if (typeof delta === "string" && delta) events.push({ delta });
      if (json.choices?.[0]?.finish_reason) events.push({ done: true });
    } catch {
      // Incomplete or non-JSON keepalive lines are ignored.
    }
  }
  return events;
}

export function pullSseEvents(buffer, { flush = false } = {}) {
  const parts = buffer.replace(/\r\n/g, "\n").split("\n\n");
  const rest = flush ? "" : parts.pop() ?? "";
  const events = [];
  for (const part of parts) {
    if (part.trim()) events.push(...parseSseBlock(part));
  }
  if (flush && rest.trim()) events.push(...parseSseBlock(rest));
  return { rest, events };
}

export function extractReply(payload) {
  const content = payload?.choices?.[0]?.message?.content;
  return typeof content === "string" ? content : "";
}
