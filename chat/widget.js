(function () {
  if (window.__idrootSupportChat) return;
  window.__idrootSupportChat = true;

  var STORAGE_KEY = "idroot-support-chat-v1";
  var MAX_MESSAGE = 2000;
  var MAX_HISTORY = 16;
  var MAX_TOTAL = 12000;

  var UI = {
    en: {
      open: "Open support chat",
      close: "Close",
      title: "Support",
      subtitle: "AI assistant for idroot.org",
      newChat: "New chat",
      placeholder: "Ask about idroot.org…",
      send: "Send",
      greeting:
        "Hi. I answer questions about idroot.org from the published pages. If I don't know something, I'll say so.",
      typing: "Writing a reply",
      disclaimer:
        "AI assistant. Replies can be incomplete. Messages are sent to an AI service. For a person:",
      message_too_long: "That message is too long. Please shorten it.",
      history_too_long: "This conversation is too long. Start a new chat.",
      rate_limited: "Too many messages. Please wait a few minutes.",
      not_configured: "The assistant is not available yet. Please email",
      upstream_error: "The assistant is temporarily unavailable. Please email",
      network: "The assistant could not be reached. Please email",
      generic: "Something went wrong. Please try again, or email",
      empty: "I don't have a reply for that. Please email",
    },
    de: {
      open: "Support-Chat öffnen",
      close: "Schließen",
      title: "Support",
      subtitle: "KI-Assistent für idroot.org",
      newChat: "Neuer Chat",
      placeholder: "Frage zu idroot.org …",
      send: "Senden",
      greeting:
        "Hallo. Ich beantworte Fragen zu idroot.org anhand der veröffentlichten Seiten. Wenn ich etwas nicht weiß, sage ich das.",
      typing: "Antwort wird geschrieben",
      disclaimer:
        "KI-Assistent. Antworten können unvollständig sein. Nachrichten werden an einen KI-Dienst gesendet. Für einen Menschen:",
      message_too_long: "Diese Nachricht ist zu lang. Bitte kürze sie.",
      history_too_long: "Der Verlauf ist zu lang. Starte einen neuen Chat.",
      rate_limited: "Zu viele Nachrichten. Bitte warte ein paar Minuten.",
      not_configured: "Der Assistent ist noch nicht eingerichtet. Bitte schreib an",
      upstream_error: "Der Assistent ist gerade nicht erreichbar. Bitte schreib an",
      network: "Der Assistent ist nicht erreichbar. Bitte schreib an",
      generic: "Etwas ist schiefgelaufen. Bitte versuche es erneut oder schreib an",
      empty: "Dazu habe ich keine Antwort. Bitte schreib an",
    },
    es: {
      open: "Abrir el chat de soporte",
      close: "Cerrar",
      title: "Soporte",
      subtitle: "Asistente de IA de idroot.org",
      newChat: "Chat nuevo",
      placeholder: "Pregunta sobre idroot.org…",
      send: "Enviar",
      greeting:
        "Hola. Respondo preguntas sobre idroot.org a partir de las páginas publicadas. Si no sé algo, lo digo.",
      typing: "Escribiendo una respuesta",
      disclaimer:
        "Asistente de IA. Las respuestas pueden estar incompletas. Los mensajes se envían a un servicio de IA. Para una persona:",
      message_too_long: "Ese mensaje es demasiado largo. Acórtalo.",
      history_too_long: "Esta conversación es demasiado larga. Empieza un chat nuevo.",
      rate_limited: "Demasiados mensajes. Espera unos minutos.",
      not_configured: "El asistente todavía no está disponible. Escribe a",
      upstream_error: "El asistente no está disponible ahora. Escribe a",
      network: "No se pudo contactar al asistente. Escribe a",
      generic: "Algo ha fallado. Inténtalo de nuevo o escribe a",
      empty: "No tengo una respuesta para eso. Escribe a",
    },
    pt: {
      open: "Abrir o chat de suporte",
      close: "Fechar",
      title: "Suporte",
      subtitle: "Assistente de IA do idroot.org",
      newChat: "Novo chat",
      placeholder: "Pergunte sobre o idroot.org…",
      send: "Enviar",
      greeting:
        "Olá. Respondo a perguntas sobre o idroot.org com base nas páginas publicadas. Se eu não souber, digo isso.",
      typing: "A escrever uma resposta",
      disclaimer:
        "Assistente de IA. As respostas podem estar incompletas. As mensagens são enviadas a um serviço de IA. Para uma pessoa:",
      message_too_long: "Essa mensagem é longa demais. Encurte-a.",
      history_too_long: "Esta conversa está longa demais. Comece um chat novo.",
      rate_limited: "Mensagens demais. Espere alguns minutos.",
      not_configured: "O assistente ainda não está disponível. Escreva para",
      upstream_error: "O assistente está indisponível agora. Escreva para",
      network: "Não foi possível contactar o assistente. Escreva para",
      generic: "Algo correu mal. Tente de novo ou escreva para",
      empty: "Não tenho uma resposta para isso. Escreva para",
    },
    ja: {
      open: "サポートチャットを開く",
      close: "閉じる",
      title: "サポート",
      subtitle: "idroot.org の AI アシスタント",
      newChat: "新しいチャット",
      placeholder: "idroot.org について質問する…",
      send: "送信",
      greeting:
        "こんにちは。公開されているページに基づいて、idroot.org についてお答えします。わからないことは、わからないとお伝えします。",
      typing: "返信を作成しています",
      disclaimer:
        "AI アシスタントです。回答は不完全な場合があります。メッセージは AI サービスへ送信されます。人によるサポート:",
      message_too_long: "メッセージが長すぎます。短くしてください。",
      history_too_long: "会話が長すぎます。新しいチャットを始めてください。",
      rate_limited: "メッセージが多すぎます。数分後にもう一度お試しください。",
      not_configured: "アシスタントはまだ利用できません。メールで連絡してください:",
      upstream_error: "アシスタントは一時的に利用できません。メールで連絡してください:",
      network: "アシスタントに接続できません。メールで連絡してください:",
      generic: "問題が発生しました。もう一度試すか、メールで連絡してください:",
      empty: "回答がありません。メールで連絡してください:",
    },
  };

  var pageLang = (document.documentElement.lang || "en").toLowerCase();
  var lang = UI[pageLang.slice(0, 2)] ? pageLang.slice(0, 2) : "en";
  var t = UI[lang];
  var history = loadHistory();
  saveHistory();
  var supportEmail = "";
  var open = false;
  var sending = false;
  var abortController = null;

  var host = document.createElement("div");
  host.id = "idroot-support-chat";
  host.style.cssText = [
    "position:fixed",
    "inset:0",
    "z-index:2147483000",
    "display:block",
    "margin:0",
    "padding:0",
    "border:0",
    "width:100%",
    "height:100%",
    "pointer-events:none",
    "background:transparent",
    "line-height:normal",
  ].join(";");
  host.lang = lang;

  var shadow = host.attachShadow({ mode: "open" });
  var style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = "/chat/widget.css";
  shadow.appendChild(style);

  var launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "launcher";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "idroot-support-panel");
  launcher.setAttribute("aria-label", t.open);
  launcher.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.3 0-2.5-.3-3.6-.8L3 21l1.4-5.5A8.5 8.5 0 1 1 21 12z"/></svg>';

  var panel = document.createElement("section");
  panel.className = "panel";
  panel.id = "idroot-support-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "false");
  panel.setAttribute("aria-label", t.title);
  panel.hidden = true;

  var header = document.createElement("div");
  header.className = "header";
  var headerText = document.createElement("div");
  headerText.className = "header-text";
  var title = document.createElement("strong");
  title.textContent = t.title;
  var subtitle = document.createElement("span");
  subtitle.textContent = t.subtitle;
  headerText.append(title, subtitle);

  var actions = document.createElement("div");
  actions.className = "header-actions";
  var newButton = iconButton(t.newChat, "new");
  var closeButton = iconButton(t.close, "close");
  actions.append(newButton, closeButton);
  header.append(headerText, actions);

  var log = document.createElement("div");
  log.className = "log";
  log.setAttribute("role", "log");
  log.setAttribute("aria-live", "polite");

  var typing = document.createElement("div");
  typing.className = "typing";
  typing.setAttribute("role", "status");
  var typingText = document.createElement("span");
  typingText.className = "sr-only";
  typingText.textContent = t.typing;
  typing.append(document.createElement("i"), document.createElement("i"), document.createElement("i"), typingText);

  var form = document.createElement("form");
  form.className = "composer";
  var label = document.createElement("label");
  label.className = "sr-only";
  label.htmlFor = "idroot-support-input";
  label.textContent = t.placeholder;
  var input = document.createElement("textarea");
  input.id = "idroot-support-input";
  input.rows = 1;
  input.maxLength = MAX_MESSAGE;
  input.required = true;
  input.placeholder = t.placeholder;
  input.setAttribute("enterkeyhint", "send");
  var send = document.createElement("button");
  send.type = "submit";
  send.className = "send";
  send.textContent = t.send;
  form.append(label, input, send);

  var disclaimer = document.createElement("p");
  disclaimer.className = "disclaimer";

  panel.append(header, log, form, disclaimer);
  shadow.append(launcher, panel);
  document.body.appendChild(host);

  renderDisclaimer();
  renderHistory();
  loadConfig();

  launcher.addEventListener("click", function () {
    setOpen(true);
  });
  closeButton.addEventListener("click", function () {
    setOpen(false);
  });
  newButton.addEventListener("click", function () {
    if (abortController) abortController.abort();
    history = [];
    saveHistory();
    log.replaceChildren();
    setTyping(false);
    setSending(false);
    renderHistory();
    input.focus();
  });
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    submit();
  });
  input.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    form.requestSubmit();
  });
  input.addEventListener("input", function () {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 120) + "px";
  });
  document.addEventListener("click", function (event) {
    if (!open) return;
    if (event.composedPath().indexOf(host) !== -1) return;
    setOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (open && event.key === "Escape") setOpen(false);
  });

  function iconButton(name, kind) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "icon-button";
    button.setAttribute("aria-label", name);
    button.title = name;
    button.innerHTML =
      kind === "close"
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
    return button;
  }

  function setOpen(next) {
    open = next;
    host.classList.toggle("open", open);
    panel.hidden = !open;
    launcher.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open && window.matchMedia("(max-width: 640px)").matches ? "hidden" : "";
    if (open) input.focus();
    else launcher.focus();
  }

  function renderHistory() {
    if (!history.length) {
      addBubble("local", t.greeting);
      return;
    }
    history.forEach(function (message) {
      addBubble(message.role, message.content);
    });
  }

  function addBubble(role, text) {
    var item = document.createElement("div");
    item.className = "msg " + role;
    var bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = text;
    item.appendChild(bubble);
    log.appendChild(item);
    log.scrollTop = log.scrollHeight;
    return bubble;
  }

  function addError(code) {
    var item = document.createElement("div");
    item.className = "msg error";
    var bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.append(document.createTextNode((t[code] || t.generic) + " "));
    var link = mailLink();
    if (link) bubble.appendChild(link);
    item.appendChild(bubble);
    log.appendChild(item);
    log.scrollTop = log.scrollHeight;
  }

  function mailLink() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supportEmail)) return null;
    var link = document.createElement("a");
    link.href = "mailto:" + supportEmail;
    link.textContent = supportEmail;
    return link;
  }

  function renderDisclaimer() {
    disclaimer.replaceChildren(document.createTextNode(t.disclaimer + " "));
    var link = mailLink();
    if (link) disclaimer.appendChild(link);
  }

  function setTyping(show) {
    typing.classList.toggle("show", show);
    if (show && !typing.parentNode) log.appendChild(typing);
    if (show) log.scrollTop = log.scrollHeight;
  }

  function setSending(next) {
    sending = next;
    send.disabled = next;
    input.disabled = next;
  }

  function submit() {
    if (sending) return;
    var text = input.value.trim();
    if (!text) return;
    if (text.length > MAX_MESSAGE) {
      addError("message_too_long");
      return;
    }

    history.push({ role: "user", content: text });
    history = fitHistory(history);
    saveHistory();
    addBubble("user", text);
    input.value = "";
    input.style.height = "auto";
    ask();
  }

  async function ask() {
    setSending(true);
    setTyping(true);
    abortController = new AbortController();
    var bubble = null;
    var reply = "";
    try {
      var response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: fitHistory(history),
          lang: pageLang,
          stream: true,
        }),
        signal: abortController.signal,
      });
      var type = response.headers.get("content-type") || "";
      if (!response.ok) {
        var code = "generic";
        if (type.indexOf("json") !== -1) {
          var problem = await response.json().catch(function () {
            return {};
          });
          if (problem && typeof problem.error === "string") code = problem.error;
        }
        throw Object.assign(new Error(code), { code: code });
      }
      if (type.indexOf("text/event-stream") === -1) {
        throw Object.assign(new Error("upstream_error"), { code: "upstream_error" });
      }

      var reader = response.body.getReader();
      var decoder = new TextDecoder();
      var buffer = "";
      while (true) {
        var chunk = await reader.read();
        buffer += decoder.decode(chunk.value || new Uint8Array(), { stream: !chunk.done });
        var parts = buffer.split("\n\n");
        buffer = parts.pop() || "";
        parts.forEach(function (part) {
          var line = part.trim();
          if (line.indexOf("data:") !== 0) return;
          var payload;
          try {
            payload = JSON.parse(line.slice(5).trim());
          } catch (error) {
            return;
          }
          if (payload.error) throw Object.assign(new Error(payload.error), { code: payload.error });
          if (payload.delta) {
            if (!bubble) {
              setTyping(false);
              bubble = addBubble("assistant", "");
            }
            reply += payload.delta;
            bubble.textContent = reply;
            log.scrollTop = log.scrollHeight;
          }
        });
        if (chunk.done) break;
      }

      reply = reply.trim();
      if (!reply) {
        addError("empty");
        return;
      }
      history.push({ role: "assistant", content: reply.slice(0, MAX_MESSAGE) });
      history = fitHistory(history);
      saveHistory();
    } catch (error) {
      if (error && error.name === "AbortError") return;
      if (bubble) bubble.parentElement.classList.add("incomplete");
      var code = error && error.code && t[error.code] ? error.code : error && error.name === "TypeError" ? "network" : "generic";
      addError(code);
    } finally {
      setTyping(false);
      setSending(false);
      abortController = null;
    }
  }

  function fitHistory(messages) {
    var kept = [];
    var total = 0;
    for (var index = messages.length - 1; index >= 0; index -= 1) {
      var message = messages[index];
      if (!message || (message.role !== "user" && message.role !== "assistant")) continue;
      if (typeof message.content !== "string") continue;
      var content = message.content.trim();
      if (!content) continue;
      if (content.length > MAX_MESSAGE) content = content.slice(0, MAX_MESSAGE);
      if (kept.length >= MAX_HISTORY) break;
      if (kept.length > 0 && total + content.length > MAX_TOTAL) break;
      total += content.length;
      kept.push({ role: message.role, content: content });
    }
    return kept.reverse();
  }

  function loadHistory() {
    try {
      var parsed = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(parsed)) return [];
      return fitHistory(
        parsed.filter(function (message) {
          return (
            message &&
            (message.role === "user" || message.role === "assistant") &&
            typeof message.content === "string" &&
            message.content.trim()
          );
        }),
      );
    } catch (error) {
      return [];
    }
  }

  function saveHistory() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (error) {
      // The chat still works if the browser refuses storage.
    }
  }

  function loadConfig() {
    fetch("/support/config.json")
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (config) {
        if (!config || typeof config.supportEmail !== "string") return;
        supportEmail = config.supportEmail.trim();
        renderDisclaimer();
      })
      .catch(function () {});
  }
})();
