/* ==========================================================================
   Affichage du portfolio à partir de content.js.
   Normalement, tu n'as PAS besoin de modifier ce fichier.
   ========================================================================== */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) { document.body.insertAdjacentHTML("afterbegin", "<p style='padding:2rem'>content.js introuvable.</p>"); return; }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ───────── Utilitaires ───────── */
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // **mot** → mot en dégradé
  function rich(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<span class="grad">$1</span>'); }
  function plain(t) { return String(t || "").replace(/\*\*/g, ""); }
  function visible(list) { return (list || []).filter(function (x) { return !x.hidden; }); }
  function initials(title) {
    var w = String(title).split(/[\s·\-–—'’]+/).filter(function (x) { return x.length > 2; });
    return (w[0] ? w[0][0] : "•").toUpperCase() + (w[1] ? w[1][0].toUpperCase() : "");
  }

  var ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3" fill="currentColor"/>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    agent: '<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',
    doc: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    app: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || "") + "</svg>"; }
  window.__icon = icon;

  var TYPE_LABEL = { hackathon: "Hackathon", event: "Événement", orientation: "Orientation", formation: "Formation" };
  var TYPE_COLOR = { hackathon: "#8b7bff", event: "#2de2c4", orientation: "#ff8a5b", formation: "#fbbf24" };

  /* ───────── Thème, navigation ───────── */
  var root = document.documentElement;
  function setThemeIcon() { $("#themeBtn").innerHTML = icon(root.getAttribute("data-theme") === "dark" ? "sun" : "moon"); }
  $("#themeBtn").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    $('meta[name="theme-color"]').setAttribute("content", next === "dark" ? "#0b0c12" : "#f6f4ee");
    setThemeIcon();
  });
  setThemeIcon();

  var menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
  menuBtn.innerHTML = icon("menu");
  menuBtn.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.innerHTML = icon(open ? "close" : "menu");
  });
  $$("a", navLinks).forEach(function (a) {
    a.addEventListener("click", function () { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.innerHTML = icon("menu"); });
  });
  var nav = $("#nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ───────── En-tête, héros ───────── */
  var P = S.profile;
  document.title = P.name + " | " + P.role;
  $("#favicon").href = P.favicon || "images/logo.jpg";
  $("#brandMark").textContent = P.initials || "SB";
  $("#brandName").textContent = P.name;
  $("#availability").textContent = P.availability;
  $("#heroRole").textContent = P.role + " · " + P.school;
  $("#heroTitle").innerHTML = rich(P.headline);
  $("#heroIntro").textContent = P.intro;
  $("#heroPhoto").src = P.photo; $("#heroPhoto").alt = P.name;
  $("#cvBtnNav").href = P.cv; $("#cvBtnHero").href = P.cv;
  $("#chatIconHero").innerHTML = icon("chat");
  $("#chatIconHero").style.display = "inline-flex";
  $("#openChatHero").addEventListener("click", function () { if (window.openChat) window.openChat(); });

  // Chiffres clés
  $("#stats").innerHTML = (P.highlights || []).map(function (h) {
    return '<div class="stat reveal"><div class="stat-value">' + esc(h.prefix || "") + '<span class="count" data-to="' + esc(h.value) + '">0</span>' + esc(h.suffix || "") + '</div><div class="stat-label">' + esc(h.label) + "</div></div>";
  }).join("");

  // Bandeau de technologies
  var techs = [];
  visible(S.projects).forEach(function (p) { (p.tags || []).forEach(function (t) { if (techs.indexOf(t) < 0) techs.push(t); }); });
  (S.skills || []).forEach(function (g) { g.items.forEach(function (i) { if (i.length < 20 && techs.indexOf(i) < 0 && techs.length < 34) techs.push(i); }); });
  var marqueeHtml = techs.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
  $("#marquee").innerHTML = marqueeHtml + marqueeHtml;

  /* ───────── À propos, parcours ───────── */
  $("#aboutText").innerHTML = (P.about || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
  $("#focus").innerHTML = (S.focus || []).map(function (f) {
    return '<div class="focus-card"><div class="focus-icon">' + icon(f.icon) + "</div><div><h4>" + esc(f.title) + "</h4><p>" + esc(f.text) + "</p></div></div>";
  }).join("");

  $("#timeline").innerHTML = (S.experience || []).map(function (e) {
    var proj = e.project && findProject(e.project);
    return '<li class="t-item"><div class="t-period">' + esc(e.period) + '</div><div class="t-title">' + esc(e.title) + '</div><div class="t-org">' + esc(e.org) + "</div>" +
      (e.summary ? '<p class="t-sum">' + esc(e.summary) + "</p>" : "") +
      (e.bullets ? '<ul class="t-list">' + e.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" : "") +
      (proj ? '<a class="t-link" href="#projet-' + esc(proj.id) + '">Voir la fiche du projet →</a>' : "") + "</li>";
  }).join("");
  $("#education").innerHTML = (S.education || []).map(function (e) {
    return '<li class="t-item"><div class="t-period">' + esc(e.period) + '</div><div class="t-title">' + esc(e.title) + '</div><div class="t-org">' + esc(e.org) + "</div></li>";
  }).join("");
  $("#languages").innerHTML = (S.languages || []).map(function (l) { return "<li>" + esc(l.name) + "<b>" + esc(l.level) + "</b></li>"; }).join("");

  /* ───────── Cartes ───────── */
  function findProject(id) { return visible(S.projects).filter(function (p) { return p.id === id; })[0]; }
  function findActivity(id) { return visible(S.activities).filter(function (a) { return a.id === id; })[0]; }

  function coverHTML(item, color, aspectClass) {
    var imgs = item.images || [];
    var pos = item.imagePos ? ' style="object-position:' + esc(item.imagePos) + '"' : "";
    if (!imgs.length) return '<div class="cover"><div class="cover-art" style="--c:' + color + '"><span>' + esc(initials(item.title)) + "</span></div></div>";
    if (item.imageFit === "phones") {
      return '<div class="cover phones" style="background:linear-gradient(135deg,' + color + '33,' + color + '11)">' +
        imgs.slice(0, 3).map(function (s) { return '<img src="' + esc(s) + '" alt="" loading="lazy">'; }).join("") +
        (imgs.length > 3 ? '<span class="cover-count">' + imgs.length + " écrans</span>" : "") + "</div>";
    }
    var cls = item.imageFit === "contain" ? " contain" : "";
    var bg = item.imageFit === "contain" ? ' style="background:linear-gradient(135deg,' + color + '33,' + color + '11)"' : "";
    return '<div class="cover' + cls + '"' + bg + '><img src="' + esc(imgs[0]) + '" alt="' + esc(item.title) + '" loading="lazy"' + pos + ">" +
      (imgs.length > 1 ? '<span class="cover-count">' + imgs.length + " images</span>" : "") + "</div>";
  }

  function renderProjects() {
    $("#projectGrid").innerHTML = visible(S.projects).map(function (p) {
      var c = p.color || "#8b7bff";
      return '<a class="card reveal" href="#projet-' + esc(p.id) + '" style="--c:' + c + '">' + coverHTML(p, c) +
        '<div class="card-body"><div class="card-kind">' + esc(p.kind) + "</div><h3>" + esc(p.title) + "</h3><p>" + esc(p.summary) + "</p>" +
        '<div class="tags">' + (p.tags || []).slice(0, 5).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
        '<span class="card-more">Voir comment ça marche <span class="arrow">→</span></span></div></a>';
    }).join("");
    $("#otherWorks").innerHTML = (S.otherWorks || []).map(function (o) {
      return '<div class="mini"><h4>' + esc(o.title) + "</h4><p>" + esc(o.text) + "</p></div>";
    }).join("");
  }

  var activeFilter = "all";
  function renderActivities() {
    var list = visible(S.activities);
    var types = ["all"]; list.forEach(function (a) { if (types.indexOf(a.type) < 0) types.push(a.type); });
    $("#activityFilters").innerHTML = types.map(function (t) {
      return '<button class="filter" role="tab" type="button" data-f="' + t + '" aria-selected="' + (t === activeFilter) + '">' + (t === "all" ? "Tout" : (TYPE_LABEL[t] || t) + "s") + "</button>";
    }).join("");
    $$(".filter").forEach(function (b) {
      b.addEventListener("click", function () { activeFilter = b.getAttribute("data-f"); renderActivities(); observeReveals(); });
    });
    $("#activityGrid").innerHTML = list.filter(function (a) { return activeFilter === "all" || a.type === activeFilter; }).map(function (a) {
      var c = a.color || TYPE_COLOR[a.type] || "#8b7bff";
      var meta = [a.date, a.location].filter(Boolean).join(" · ");
      return '<a class="card reveal in" href="#activite-' + esc(a.id) + '" style="--c:' + c + '">' + coverHTML(Object.assign({ imagePos: "center 30%" }, a), c) +
        '<div class="card-body"><div class="card-kind">' + esc(TYPE_LABEL[a.type] || a.type) + "</div><h3>" + esc(a.title) + "</h3>" +
        (a.role ? '<div class="card-role">' + esc(a.role) + "</div>" : "") + (meta ? '<div class="card-meta">' + esc(meta) + "</div>" : "") +
        "<p>" + esc(a.summary) + '</p><span class="card-more">En savoir plus <span class="arrow">→</span></span></div></a>';
    }).join("");
    bindSpotlight();
  }

  /* Halo lumineux qui suit la souris */
  function bindSpotlight() {
    $$(".card").forEach(function (c) {
      if (c.__spot) return; c.__spot = true;
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ───────── Compétences, contact ───────── */
  $("#skillsGrid").innerHTML = (S.skills || []).map(function (g) {
    return '<div class="skill-group reveal"><h4>' + esc(g.group) + '</h4><div class="tags">' + g.items.map(function (i) { return '<span class="tag">' + esc(i) + "</span>"; }).join("") + "</div></div>";
  }).join("");
  $("#interests").innerHTML = "<b>Centres d'intérêt : </b>" + esc(S.interests || "");

  $("#contactText").textContent = P.contactText || "Une question, une opportunité, un projet ? Écrivez-moi, je réponds avec plaisir.";
  var phoneHref = "tel:" + String(P.phone || "").replace(/[^\d+]/g, "");
  $("#contactLinks").innerHTML =
    '<a class="btn btn-primary" href="mailto:' + esc(P.email) + '">' + icon("mail") + esc(P.email) + "</a>" +
    (P.phone ? '<a class="btn btn-ghost" href="' + esc(phoneHref) + '">' + icon("phone") + esc(P.phone) + "</a>" : "") +
    '<a class="btn btn-ghost" href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">' + icon("linkedin") + "LinkedIn</a>" +
    '<a class="btn btn-ghost" href="' + esc(P.github) + '" target="_blank" rel="noopener">' + icon("github") + "GitHub</a>" +
    '<a class="btn btn-ghost" href="' + esc(P.cv) + '" download>' + icon("download") + "Mon CV</a>";
  $("#footerText").textContent = "© " + new Date().getFullYear() + " " + P.name + " · " + P.location;

  /* ───────── Fiche détaillée (modale) ───────── */
  var modal = $("#modal"), panel = $(".modal-panel", modal), body = $("#modalBody");
  $("#modalClose").innerHTML = icon("close");
  var lastFocus = null, pushed = false;

  function gallery(item, color) {
    var imgs = item.images || [];
    if (!imgs.length) return "";
    if (item.imageFit === "phones") {
      return '<div class="m-gallery"><div class="phone-strip">' + imgs.map(function (s, i) {
        return '<img src="' + esc(s) + '" alt="' + esc(item.title) + " — écran " + (i + 1) + '" loading="lazy">';
      }).join("") + "</div></div>";
    }
    var fit = item.imageFit === "cover" ? " cover-fit" : "";
    var slides = imgs.map(function (s, i) {
      return '<div class="gal-slide' + fit + '"><img src="' + esc(s) + '" alt="' + esc(item.title) + " — image " + (i + 1) + '"' + (i ? ' loading="lazy"' : "") + (item.imagePos ? ' style="object-position:' + esc(item.imagePos) + '"' : "") + "></div>";
    }).join("");
    var multi = imgs.length > 1;
    return '<div class="m-gallery"><div class="gal" style="--c:' + color + '"><div class="gal-stage" id="galStage">' + slides + "</div>" +
      (multi ? '<span class="gal-count" id="galCount">1 / ' + imgs.length + '</span><button class="gal-btn prev" type="button" aria-label="Image précédente">' + icon("left") + '</button><button class="gal-btn next" type="button" aria-label="Image suivante">' + icon("right") + "</button>" +
        '<div class="gal-dots">' + imgs.map(function (_, i) { return '<button type="button" aria-label="Image ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : "") + "></button>"; }).join("") + "</div>" : "") +
      "</div>" + (multi ? '<div class="gal-thumbs">' + imgs.map(function (s, i) { return '<button type="button" aria-label="Voir l\'image ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : "") + '><img src="' + esc(s) + '" alt="" loading="lazy"></button>'; }).join("") + "</div>" : "") + "</div>";
  }

  function bindGallery() {
    var stage = $("#galStage"); if (!stage) return;
    var slides = $$(".gal-slide", stage), dots = $$(".gal-dots button"), thumbs = $$(".gal-thumbs button"), count = $("#galCount");
    function go(i) { i = Math.max(0, Math.min(slides.length - 1, i)); stage.scrollTo({ left: i * stage.clientWidth, behavior: reduceMotion ? "auto" : "smooth" }); }
    function cur() { return Math.round(stage.scrollLeft / (stage.clientWidth || 1)); }
    stage.addEventListener("scroll", function () {
      var i = cur();
      dots.forEach(function (d, k) { d.setAttribute("aria-current", k === i); });
      thumbs.forEach(function (d, k) { d.setAttribute("aria-current", k === i); });
      if (count) count.textContent = (i + 1) + " / " + slides.length;
    }, { passive: true });
    var prev = $(".gal-btn.prev"), next = $(".gal-btn.next");
    if (prev) prev.addEventListener("click", function () { go(cur() - 1); });
    if (next) next.addEventListener("click", function () { go(cur() + 1); });
    dots.concat(thumbs).forEach(function (b) { /* dots et miniatures */ });
    dots.forEach(function (d, k) { d.addEventListener("click", function () { go(k); }); });
    thumbs.forEach(function (d, k) { d.addEventListener("click", function () { go(k); }); });
    stage.setAttribute("tabindex", "0");
    stage.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") go(cur() + 1); if (e.key === "ArrowLeft") go(cur() - 1); });
  }

  function linkBtns(p) {
    var out = "";
    if (p.video) out += '<a class="btn btn-primary btn-small" href="' + esc(p.video) + '" target="_blank" rel="noopener">' + icon("play") + "Voir la démo vidéo</a>";
    if (p.demo) out += '<a class="btn btn-ghost btn-small" href="' + esc(p.demo) + '" target="_blank" rel="noopener">' + icon("external") + "Voir le site</a>";
    if (p.github) out += '<a class="btn btn-ghost btn-small" href="' + esc(p.github) + '" target="_blank" rel="noopener">' + icon("github") + "Code source</a>";
    return out ? '<div class="m-actions">' + out + "</div>" : "";
  }

  function projectModal(p) {
    var c = p.color || "#8b7bff";
    var meta = [p.period, p.status].filter(Boolean).map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("");
    return '<div class="m-head" style="--c:' + c + '"><div class="m-kind">' + esc(p.kind) + '</div><h2 id="modalTitle">' + esc(p.title) + "</h2>" +
      (meta ? '<div class="m-meta">' + meta + "</div>" : "") + '<p class="m-summary">' + esc(p.summary) + "</p>" + linkBtns(p) + "</div>" +
      gallery(p, c) +
      (p.context ? '<section class="m-section"><h3>Contexte</h3><p>' + esc(p.context) + "</p></section>" : "") +
      (p.how && p.how.length ? '<section class="m-section"><h3>Comment ça marche</h3><ol class="steps">' + p.how.map(function (s) { return "<li class='step'><h4>" + esc(s.title) + "</h4><p>" + esc(s.text) + "</p></li>"; }).join("") + "</ol></section>" : "") +
      (p.stack && p.stack.length ? '<section class="m-section"><h3>Technologies utilisées</h3><div class="stack-list">' + p.stack.map(function (t) { return '<div class="stack-item"><b>' + esc(t.name) + "</b><span>" + esc(t.why) + "</span></div>"; }).join("") + "</div></section>" : "") +
      (p.results && p.results.length ? '<section class="m-section"><h3>Résultats</h3><div class="results">' + p.results.map(function (r) { return '<div class="result">' + esc(r) + "</div>"; }).join("") + "</div></section>" : "") +
      (p.role ? '<section class="m-section"><h3>Mon rôle</h3><div class="m-note"><p>' + esc(p.role) + "</p></div></section>" : "");
  }

  function activityModal(a) {
    var c = a.color || TYPE_COLOR[a.type] || "#8b7bff";
    var meta = [a.role, a.organizer, a.date, a.location, a.duration].filter(Boolean).map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("");
    return '<div class="m-head" style="--c:' + c + '"><div class="m-kind">' + esc(TYPE_LABEL[a.type] || a.type) + '</div><h2 id="modalTitle">' + esc(a.title) + "</h2>" +
      (meta ? '<div class="m-meta">' + meta + "</div>" : "") + '<p class="m-summary">' + esc(a.summary) + "</p>" + linkBtns(a) + "</div>" +
      gallery(a, c) +
      (a.details && a.details.length ? '<section class="m-section"><h3>En détail</h3>' + a.details.map(function (d) { return "<p>" + esc(d) + "</p>"; }).join("") + "</section>" : "") +
      (a.highlights && a.highlights.length ? '<section class="m-section"><h3>Ce que j\'ai fait</h3><div class="results">' + a.highlights.map(function (r) { return '<div class="result">' + esc(r) + "</div>"; }).join("") + "</div></section>" : "") +
      (a.skills && a.skills.length ? '<section class="m-section"><h3>Compétences développées</h3><div class="tags">' + a.skills.map(function (s) { return '<span class="tag">' + esc(s) + "</span>"; }).join("") + "</div></section>" : "");
  }

  function openModal(type, id) {
    var item = type === "projet" ? findProject(id) : findActivity(id);
    if (!item) { closeModal(true); return; }
    if (!modal.hidden && modal.getAttribute("data-id") === type + "-" + id) return;
    lastFocus = lastFocus || document.activeElement;
    body.innerHTML = type === "projet" ? projectModal(item) : activityModal(item);
    modal.setAttribute("data-id", type + "-" + id);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    panel.scrollTop = 0; panel.focus({ preventScroll: true });
    bindGallery();
  }
  function closeModal(silent) {
    if (modal.hidden) return;
    modal.hidden = true; body.innerHTML = ""; modal.removeAttribute("data-id");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
    lastFocus = null;
  }
  function requestClose() {
    if (/^#(projet|activite)-/.test(location.hash)) {
      if (pushed) { pushed = false; history.back(); }
      else history.replaceState(null, "", location.pathname + location.search);
    }
    closeModal();
  }
  function route(fromHashChange) {
    var m = location.hash.match(/^#(projet|activite)-(.+)$/);
    if (m) { if (fromHashChange === true) pushed = true; openModal(m[1], decodeURIComponent(m[2])); }
    else closeModal(true);
  }
  window.addEventListener("hashchange", function () { route(true); });
  $$("[data-close]", modal).forEach(function (el) { el.addEventListener("click", requestClose); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) requestClose(); });

  /* ───────── Animations d'apparition, compteurs ───────── */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("in"); io.unobserve(en.target);
      $$(".count", en.target).forEach(countUp);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  function observeReveals() {
    $$(".reveal:not(.in)").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
  }
  function countUp(el) {
    if (el.__done) return; el.__done = true;
    var to = parseFloat(el.getAttribute("data-to")) || 0;
    if (reduceMotion) { el.textContent = to; return; }
    var t0 = performance.now(), dur = 1400;
    (function tick(t) {
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * e);
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }

  /* ───────── Lien actif dans le menu ───────── */
  if ("IntersectionObserver" in window) {
    var links = {}; $$("#navLinks a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.toggle("active", k === en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["top", "about", "projects", "activities", "skills", "contact"].forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  /* ───────── Réseau de neurones animé (arrière-plan du héros) ───────── */
  (function network() {
    var cv = $("#net"); if (!cv || reduceMotion) return;
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0, pts = [], mouse = { x: -999, y: -999 }, running = true, color = "139,123,255";
    function readColor() {
      var c = getComputedStyle(root).getPropertyValue("--accent").trim();
      var m = /^#([0-9a-f]{6})$/i.exec(c);
      if (m) color = parseInt(m[1].slice(0, 2), 16) + "," + parseInt(m[1].slice(2, 4), 16) + "," + parseInt(m[1].slice(4, 6), 16);
    }
    function resize() {
      var r = cv.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, Math.max(28, (W * H) / 16000)));
      pts = []; for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8 });
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) { p.x += dx / d * .6; p.y += dy / d * .6; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = "rgba(" + color + ",.75)"; ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], ex = p.x - q.x, ey = p.y - q.y, dd = ex * ex + ey * ey;
          if (dd < 14400) { ctx.strokeStyle = "rgba(" + color + "," + (0.28 * (1 - dd / 14400)).toFixed(3) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
      }
      requestAnimationFrame(frame);
    }
    readColor(); resize(); frame();
    window.addEventListener("resize", function () { resize(); });
    cv.parentElement.addEventListener("pointermove", function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.parentElement.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });
    new MutationObserver(readColor).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { var v = en[0].isIntersecting; if (v && !running) { running = true; frame(); } running = v; }).observe(cv.parentElement);
  })();

  /* ───────── Démarrage ───────── */
  renderProjects();
  renderActivities();
  bindSpotlight();
  observeReveals();
  route(false);
})();
