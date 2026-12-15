import http from "node:http";

const port = Number(process.env.PORT || 8788);

const server = http.createServer((request, response) => {
  if (request.method !== "POST" || !request.url.startsWith("/v1/chat/completions")) {
    response.writeHead(404, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ error: "not_found" }));
    return;
  }

  const auth = request.headers.authorization || "";
  if (!auth.startsWith("Bearer ") || auth.length < 12) {
    response.writeHead(401, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ error: "unauthorized" }));
    return;
  }

  const chunks = [];
  request.on("data", (chunk) => chunks.push(chunk));
  request.on("end", () => {
    let body;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
    } catch {
      response.writeHead(400, { "Content-Type": "application/json" });
      response.end(JSON.stringify({ error: "invalid_json" }));
      return;
    }

    const last = Array.isArray(body.messages) ? body.messages.filter((message) => message.role === "user").at(-1) : null;
    const text = `Mock reply: ${last?.content || "hello"}`;
    if (body.stream) {
      response.writeHead(200, { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-store" });
      for (const word of text.split(" ")) {
        response.write(`data: ${JSON.stringify({ choices: [{ delta: { content: word + " " } }] })}\n\n`);
      }
      response.write("data: [DONE]\n\n");
      response.end();
      return;
    }

    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ choices: [{ message: { role: "assistant", content: text } }] }));
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`mock xAI listening on http://127.0.0.1:${port}/v1/chat/completions`);
});
