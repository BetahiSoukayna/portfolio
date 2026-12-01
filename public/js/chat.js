/* ==========================================================================
   Mini chat : affiche la conversation et appelle /api/chat (fonction serveur
   qui contient la clé Groq). Les textes viennent de content.js (section chat).
   ========================================================================== */
(function () {
  "use strict";
  var S = window.SITE || {}, C = S.chat || {}, P = S.profile || {};
  var icon = window.__icon || function () { return ""; };
  var $ = function (s) { return document.querySelector(s); };

  var fab = $("#chatFab"), box = $("#chat"), log = $("#chatLog"), form = $("#chatForm"), input = $("#chatInput"), send = $("#chatSend"), suggest = $("#chatSuggest");
  if (!fab || !box) return;

  fab.querySelector(".chat-fab-icon").innerHTML = icon("chat");
  $("#chatClose").innerHTML = icon("close");
  send.innerHTML = icon("send");
  $("#chatTitle").textContent = C.title || "Assistant";
  $("#chatSubtitle").textContent = C.subtitle || "";
  var avatar = $("#chatAvatar");
  avatar.textContent = P.initials || "SB";
  if (P.photo) { var im = new Image(); im.src = P.photo; im.alt = ""; im.onload = function () { avatar.textContent = ""; avatar.appendChild(im); }; }

  var history = [];      // {role: "user" | "assistant", content}
  var busy = false;

  /* ── Rendu Markdown minimal et sûr (gras, code, listes, titres) ── */
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function inline(t) {
    return esc(t)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(https?:\/\/[^\s<)]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  }
  function markdown(src) {
    var lines = String(src).replace(/\r/g, "").split("\n"), out = [], list = false;
    function closeList() { if (list) { out.push("</ul>"); list = false; } }
    lines.forEach(function (ln) {
      var li = /^\s*(?:[-*•]|\d+[.)])\s+(.*)$/.exec(ln), h = /^\s*#{1,6}\s+(.*)$/.exec(ln);
      if (li) { if (!list) { out.push("<ul>"); list = true; } out.push("<li>" + inline(li[1]) + "</li>"); }
      else if (h) { closeList(); out.push("<h4>" + inline(h[1]) + "</h4>"); }
      else if (ln.trim() === "") { closeList(); }
      else { closeList(); out.push("<p>" + inline(ln) + "</p>"); }
    });
    closeList();
    return out.join("");
  }

  function add(role, text, html) {
    var d = document.createElement("div");
    d.className = "msg " + (role === "user" ? "me" : "bot");
    if (html) d.innerHTML = html; else if (role === "user") d.textContent = text; else d.innerHTML = markdown(text);
    log.appendChild(d); log.scrollTop = log.scrollHeight;
    return d;
  }

  function open() {
    box.hidden = false; fab.hidden = true; fab.setAttribute("aria-expanded", "true");
    if (!log.children.length) { add("assistant", C.greeting || "Bonjour !"); renderSuggestions(); }
    setTimeout(function () { input.focus({ preventScroll: true }); }, 50);
  }
  function close() { box.hidden = true; fab.hidden = false; fab.setAttribute("aria-expanded", "false"); fab.focus({ preventScroll: true }); }
  window.openChat = open;
  fab.addEventListener("click", open);
  $("#chatClose").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden && document.getElementById("modal").hidden) close(); });

  function renderSuggestions() {
    suggest.innerHTML = "";
    (C.suggestions || []).forEach(function (q) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = q;
      b.addEventListener("click", function () { ask(q); });
      suggest.appendChild(b);
    });
  }

  async function ask(question) {
    question = String(question || "").trim();
    if (!question || busy) return;
    busy = true; send.disabled = true; suggest.innerHTML = "";
    add("user", question); input.value = "";
    var typing = add("assistant", "", '<span class="typing"><i></i><i></i><i></i></span>');
    try {
      var ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, 30000);
      var res = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, history: history.slice(-6) }), signal: ctrl.signal
      });
      clearTimeout(timer);
      var data = await res.json().catch(function () { return {}; });
      var answer = data.response || data.error || "Désolé, je n'ai pas pu traiter votre demande. Vous pouvez m'écrire à " + (P.email || "") + ".";
      typing.innerHTML = markdown(answer);
      history.push({ role: "user", content: question }, { role: "assistant", content: answer });
    } catch (err) {
      typing.innerHTML = markdown("Je n'arrive pas à joindre le service pour le moment. Vous pouvez écrire directement à " + (P.email || "") + ".");
    } finally {
      busy = false; send.disabled = false; log.scrollTop = log.scrollHeight; input.focus({ preventScroll: true });
    }
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });
})();
