/* Veronica AI Assistant: chat widget for veronicapasqualin.github.io
   Usage: <script src="assistant-widget.js" data-endpoint="https://<worker-url>/chat" defer></script> */
(function () {
  var script = document.currentScript;
  var endpoint = script && script.getAttribute("data-endpoint");
  if (!endpoint) return;

  var IT = (navigator.language || "").toLowerCase().indexOf("it") === 0;
  var T = IT
    ? { open: "💬 Chiedi a Veronica AI", title: "Assistente di Veronica", ph: "Fai una domanda...", send: "Invia", close: "Chiudi", thinking: "Sto pensando...",
        hi: "Ciao, chiedimi pure di esperienza, competenze e progetti di Veronica.", limit: "Hai raggiunto il limite per questa chat. Scrivi a Veronica su LinkedIn: https://www.linkedin.com/in/veronica-pasqualin/",
        err: "Non riesco a rispondere ora. Riprova tra un minuto o scrivi a Veronica su LinkedIn: https://www.linkedin.com/in/veronica-pasqualin/" }
    : { open: "💬 Ask Veronica AI", title: "Veronica's assistant", ph: "Ask a question...", send: "Send", close: "Close", thinking: "Thinking...",
        hi: "Hi, ask me about Veronica's experience, skills and projects, in English or Italian.", limit: "You've reached the limit for this chat. Please reach out to Veronica on LinkedIn: https://www.linkedin.com/in/veronica-pasqualin/",
        err: "Sorry, I can't answer right now. Please try again in a minute, or contact Veronica on LinkedIn: https://www.linkedin.com/in/veronica-pasqualin/" };

  var MAX_Q = 25, MAX_CHARS = 600, KEY = "veronica-assistant-v1";
  var state = { messages: [], questions: 0, busy: false };
  try { var saved = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (saved && Array.isArray(saved.messages)) state = { messages: saved.messages, questions: saved.questions || 0, busy: false }; } catch (e) {}
  function persist() { try { sessionStorage.setItem(KEY, JSON.stringify({ messages: state.messages, questions: state.questions })); } catch (e) {} }

  var css = ".va-btn{position:fixed;right:18px;bottom:18px;z-index:9998;background:#8d96ff;color:#10131f;border:0;border-radius:999px;padding:12px 18px;font:600 15px/1.2 system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.35)}" +
    ".va-btn:focus-visible,.va-send:focus-visible,.va-x:focus-visible,.va-in:focus-visible{outline:2px solid #fff;outline-offset:2px}" +
    ".va-panel{position:fixed;right:18px;bottom:18px;z-index:9999;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 36px));display:none;flex-direction:column;background:#151826;color:#e8eaf6;border:1px solid #2a2f4a;border-radius:18px;box-shadow:0 12px 40px rgba(0,0,0,.5);font:15px/1.5 system-ui,sans-serif;overflow:hidden}" +
    ".va-panel.open{display:flex}.va-head{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid #2a2f4a;font-weight:600}" +
    ".va-x{background:none;border:0;color:#e8eaf6;font-size:20px;cursor:pointer;padding:2px 8px}.va-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}" +
    ".va-m{max-width:88%;padding:9px 13px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word}.va-m.user{align-self:flex-end;background:#8d96ff;color:#10131f}" +
    ".va-m.assistant{align-self:flex-start;background:#20243a}.va-m a{color:inherit;text-decoration:underline}.va-m.assistant a{color:#a9b0ff}" +
    ".va-form{display:flex;gap:8px;padding:10px;border-top:1px solid #2a2f4a}.va-in{flex:1;background:#0f1220;color:#e8eaf6;border:1px solid #2a2f4a;border-radius:10px;padding:9px 11px;font:inherit}" +
    ".va-send{background:#8d96ff;color:#10131f;border:0;border-radius:10px;padding:0 14px;font:600 14px system-ui,sans-serif;cursor:pointer}.va-send:disabled{opacity:.5;cursor:default}";
  var style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function fill(node, text) { // plain text with safe clickable links, never innerHTML
    node.textContent = "";
    String(text).split(/(https?:\/\/[^\s<>"')]+)/g).forEach(function (part, i) {
      if (i % 2 === 1) {
        var m = part.match(/^(.*?)([.,;:!?]*)$/), a = el("a", "", m[1]); a.href = m[1]; a.target = "_blank"; a.rel = "noopener noreferrer";
        node.appendChild(a); if (m[2]) node.appendChild(document.createTextNode(m[2]));
      } else node.appendChild(document.createTextNode(part));
    });
  }

  var btn = el("button", "va-btn", T.open); btn.type = "button"; btn.setAttribute("aria-haspopup", "dialog");
  var panel = el("div", "va-panel"); panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", T.title);
  var head = el("div", "va-head"); head.appendChild(el("span", "", T.title));
  var x = el("button", "va-x", "×"); x.type = "button"; x.setAttribute("aria-label", T.close); head.appendChild(x);
  var log = el("div", "va-log"); log.setAttribute("aria-live", "polite");
  var form = el("form", "va-form"); var input = el("input", "va-in"); input.type = "text"; input.maxLength = MAX_CHARS; input.placeholder = T.ph; input.setAttribute("aria-label", T.ph);
  var send = el("button", "va-send", T.send); send.type = "submit"; form.appendChild(input); form.appendChild(send);
  panel.appendChild(head); panel.appendChild(log); panel.appendChild(form);
  document.body.appendChild(btn); document.body.appendChild(panel);

  function add(role, text, pending) { var m = el("div", "va-m " + role); fill(m, text); log.appendChild(m); log.scrollTop = log.scrollHeight; return m; }
  function render() { log.textContent = ""; add("assistant", T.hi); state.messages.forEach(function (m) { add(m.role, m.content); }); }
  function open() { panel.classList.add("open"); btn.style.display = "none"; render(); input.focus(); }
  function close() { panel.classList.remove("open"); btn.style.display = ""; btn.focus(); }
  btn.addEventListener("click", open); x.addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open")) close(); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value.trim(); if (!q || state.busy) return;
    if (state.questions >= MAX_Q) { add("assistant", T.limit); return; }
    input.value = ""; state.busy = true; send.disabled = true; state.questions++;
    state.messages.push({ role: "user", content: q }); add("user", q);
    var wait = add("assistant", T.thinking);
    fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: state.messages.slice(-8) }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (d) { var reply = (d && d.reply) || T.err; fill(wait, reply); state.messages.push({ role: "assistant", content: reply }); })
      .catch(function () { fill(wait, T.err); state.messages.push({ role: "assistant", content: T.err }); })
      .then(function () { state.busy = false; send.disabled = false; persist(); log.scrollTop = log.scrollHeight; input.focus(); });
  });
})();
