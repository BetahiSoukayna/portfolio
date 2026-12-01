/* ==========================================================================
   Logique de l'assistant : base de connaissances construite automatiquement
   à partir de public/content.js, sélection des passages utiles pour chaque
   question, règles de style et nettoyage de la réponse.
   (Les fichiers qui commencent par _ ne sont pas des routes publiques.)
   ========================================================================== */
"use strict";

const SITE = require("../public/content.js");

const OWNER = (SITE.profile && SITE.profile.name) || "Soukayna Betahi";
const MAX_HISTORY_TURNS = 4;
const MAX_CHUNKS = 7;
const MAX_CONTEXT_CHARS = 7000;

/* ───────────── Normalisation ───────────── */
function norm(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[\u2018\u2019`]/g, "'")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
const plain = (t) => String(t || "").replace(/\*\*/g, "");
const visible = (list) => (list || []).filter((x) => !x.hidden);

/* ───────────── Salutations (sans appel au modèle) ───────────── */
const SMALL_TALK = new Set(
  ["bonjour", "salut", "hello", "hi", "hey", "salam", "bonsoir", "merci", "thanks", "thank you", "ça va", "ca va", "cava", "ça va ?", "ca va ?", "?", "??", "???", "..."].map(norm)
);
const THANKS = new Set(["merci", "thanks", "thank you"].map(norm));
const ENGLISH = new Set(["hello", "hi", "hey", "thanks", "thank you"].map(norm));

const ANSWERS = {
  greeting_fr: "Bonjour 👋 Posez-moi vos questions sur mon profil. Par exemple :\n\n- Mon parcours et ma formation\n- Mes projets en IA\n- Mes compétences techniques\n- Mes expériences et hackathons",
  greeting_en: "Hello 👋 Ask me anything about my background. For example:\n\n- My education and career path\n- My AI projects\n- My technical skills\n- My experience and hackathons",
  thanks_fr: "Avec plaisir ! N'hésitez pas si vous avez d'autres questions sur mon profil.",
  thanks_en: "You're welcome! Feel free to ask if you have more questions about my background.",
};

function smallTalkAnswer(question) {
  const q = norm(question);
  if (!SMALL_TALK.has(q)) return null;
  const lang = ENGLISH.has(q) ? "en" : "fr";
  const kind = THANKS.has(q) ? "thanks" : "greeting";
  return ANSWERS[`${kind}_${lang}`];
}

/* ───────────── Langue de la réponse ───────────── */
const FR = new Set("le la les un une des du de et est sont es tu ton ta tes vous votre vos avez as ai qui que quoi quel quelle quels quelles quand ou comment pourquoi combien avec pour dans sur chez parle presente peux peut projet projets competences experience experiences formation etudes parcours sais fais faites travaille stage j t qu".split(" "));
const EN = new Set("the and is are you your do does did have has what which who whom where when why how with for about tell can could would any her she his he projects project skills experience experiences studies work worked working background education of to in hello thanks thank".split(" "));

function detectLanguage(question, fallback = "French") {
  if (/[\u0600-\u06FF]/.test(question)) return "Arabic";
  const tokens = norm(question).match(/[a-z]+/g) || [];
  const fr = tokens.filter((t) => FR.has(t)).length;
  const en = tokens.filter((t) => EN.has(t)).length;
  if (en > fr) return "English";
  if (fr > en) return "French";
  return fallback;
}

/* ───────────── Nettoyage Markdown de la réponse ───────────── */
const THINK = /<think>[\s\S]*?<\/think>/gi;
const LIST_ITEM = /^\s*([-*•]|\d+[.)])\s+/;
const HEADING = /^\s*#{1,6}\s+/;

function cleanAnswer(raw) {
  if (!raw) return "";
  let text = String(raw).replace(THINK, "").replace(/\r\n/g, "\n").trim();
  text = text.replace(/^(\s*)[•*]\s+/gm, "$1- ");
  text = text.replace(/^#{1,2}\s+/gm, "### ");
  const out = [];
  for (const line of text.split("\n")) {
    const isList = LIST_ITEM.test(line);
    const isHeading = HEADING.test(line);
    const prev = out.length ? out[out.length - 1] : "";
    if (out.length && prev.trim()) {
      const prevIsList = LIST_ITEM.test(prev);
      const prevIsHeading = HEADING.test(prev);
      if (isHeading && !prevIsHeading) out.push("");
      else if (isList && !prevIsList) out.push("");
      else if (prevIsHeading && line.trim()) out.push("");
    }
    out.push(line);
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

/* ───────────── Base de connaissances (générée depuis content.js) ───────────── */
function buildChunks() {
  const P = SITE.profile || {};
  const chunks = [];
  const projects = visible(SITE.projects);
  const activities = visible(SITE.activities);

  chunks.push({
    id: "identite",
    always: true,
    tags: "contact email mail telephone numero phone call linkedin github disponibilite availability available stage internship pfe",
    text:
      `${P.name}, ${P.role} (${P.school}), basée à ${P.location}.\n` +
      `Contact : email ${P.email}, téléphone professionnel ${P.phone}, LinkedIn ${P.linkedin}, GitHub ${P.github}.\n` +
      `${P.availability}.`,
  });

  chunks.push({
    id: "profil",
    always: true,
    tags: "profil profile presentation qui parcours about toi specialite points forts",
    text:
      plain(P.intro) + " " + (P.about || []).map(plain).join(" ") + "\n" +
      "Chiffres clés : " + (P.highlights || []).map((h) => `${h.prefix || ""}${h.value}${h.suffix || ""} ${h.label}`).join(" ; ") + ".",
  });

  chunks.push({
    id: "apercu",
    tags: "parcours experiences experience projets projects resume overview background carriere realisations liste tout activites activities hackathons",
    text:
      "Aperçu.\nExpériences : " + (SITE.experience || []).map((e) => `${e.title} — ${e.org} (${e.period})`).join(" ; ") + ".\n" +
      "Projets : " + projects.map((p) => `${p.title} (${p.kind}${p.period ? ", " + p.period : ""}) : ${p.summary}`).join(" ") + "\n" +
      "Activités : " + activities.map((a) => `${a.title}${a.role ? " (" + a.role + ")" : ""}${a.date ? ", " + a.date : ""}`).join(" ; ") + ".",
  });

  projects.forEach((p) => {
    const stackNames = (p.stack || []).map((s) => s.name).join(" ");
    chunks.push({
      id: "projet-" + p.id,
      tags: [p.title, p.kind, (p.tags || []).join(" "), stackNames, p.id.replace(/-/g, " ")].join(" "),
      text:
        `Projet « ${p.title} » (${p.kind}${p.period ? ", " + p.period : ""}${p.status ? ", " + p.status : ""}). ${p.summary}\n` +
        (p.context ? `Contexte : ${p.context}\n` : "") +
        (p.how && p.how.length ? "Fonctionnement : " + p.how.map((s, i) => `${i + 1}) ${s.title} : ${s.text}`).join(" ") + "\n" : "") +
        (p.stack && p.stack.length ? "Technologies : " + p.stack.map((s) => `${s.name} (${s.why})`).join(", ") + "\n" : "") +
        (p.results && p.results.length ? "Résultats : " + p.results.join(" ; ") + "\n" : "") +
        (p.role ? `Mon rôle : ${p.role}` : "") +
        (p.github ? `\nCode source : ${p.github}` : ""),
    });
  });

  (SITE.experience || []).forEach((e, i) => {
    chunks.push({
      id: "exp-" + i,
      tags: [e.title, e.org, e.period, "experience stage internship parcours travail"].join(" "),
      text: `Expérience : ${e.title}, ${e.org} (${e.period}). ${e.summary || ""} ${(e.bullets || []).join(" ")}`,
    });
  });

  chunks.push({
    id: "formation",
    tags: "formation education etudes etudie study studied school university degree diploma engineering diplome ecole universite bac baccalaureat cycle ingenieur annees",
    text: "Formation : " + (SITE.education || []).map((e) => `${e.title}, ${e.org} (${e.period})`).join(" ; ") + ".",
  });

  const TYPE_WORDS = {
    hackathon: "hackathon concours",
    event: "evenement event club association organisatrice engagement forum",
    orientation: "orientation ambassadrice forum etudiant stand",
    formation: "formation cours training certification",
  };
  activities.forEach((a) => {
    chunks.push({
      id: "act-" + a.id,
      tags: [a.title, a.role, a.organizer, (a.skills || []).join(" "), TYPE_WORDS[a.type] || "", "activites activities"].join(" "),
      text:
        `Activité « ${a.title} » (${a.type}${a.role ? ", " + a.role : ""}${a.organizer ? ", " + a.organizer : ""}${a.date ? ", " + a.date : ""}${a.location ? ", " + a.location : ""}${a.duration ? ", " + a.duration : ""}). ${a.summary}\n` +
        (a.details || []).join(" ") +
        ((a.highlights || []).length ? "\nCe que j'ai fait : " + a.highlights.join(" ; ") : "") +
        ((a.skills || []).length ? "\nCompétences : " + a.skills.join(", ") : ""),
    });
  });

  chunks.push({
    id: "competences",
    tags: "competences skills technologies technos technology tech stack outils tools langages programmation maitrise python docker sql techniques frameworks bibliotheques",
    text: "Compétences techniques.\n" + (SITE.skills || []).map((g) => `${g.group} : ${g.items.join(", ")}.`).join("\n"),
  });

  chunks.push({
    id: "langues",
    tags: "langues languages speak spoken francais french anglais english arabe arabic darija interets interests hobbies",
    text:
      "Langues : " + (SITE.languages || []).map((l) => `${l.name} (${l.level})`).join(", ") + ". " +
      (SITE.interests ? `Centres d'intérêt : ${SITE.interests}` : ""),
  });

  if ((SITE.otherWorks || []).length) {
    chunks.push({
      id: "autres-travaux",
      tags: "cours academique jade fipa pytorch cnn mobilenet dyna-q reinforcement learning deep learning drl dqn ppo power bi talend etl business intelligence marketplace travaux",
      text: "Autres travaux : " + SITE.otherWorks.map((o) => `${o.title} — ${o.text}`).join(" "),
    });
  }
  return chunks;
}

const STOPWORDS = new Set("les des une que qui est sont pour dans avec sur chez tu ton tes vous votre vos quel quels quelle quelles comment quoi parle parles moi peux connais sais fais fait faire as ete etes aussi fonctionne the and you your what are how about tell can does did have has which who with for her she his him any all not was were where when why much many very".split(" "));
function stems(text) {
  return (norm(text).match(/[a-z0-9]+/g) || []).filter((t) => t.length >= 3 && !STOPWORDS.has(t)).map((t) => t.replace(/s$/, "").slice(0, 6));
}

const INDEX = buildChunks().map((c) => ({ ...c, tagStems: new Set(stems(c.tags)), textStems: new Set(stems(c.text)) }));

function selectChunks(question, history) {
  const prev = [...(history || [])].reverse().find((m) => m && m.role === "user" && m.content && String(m.content).trim() !== String(question).trim());
  const weights = new Map();
  stems(question).forEach((s) => weights.set(s, Math.max(weights.get(s) || 0, 1)));
  if (prev) stems(prev.content).forEach((s) => weights.set(s, Math.max(weights.get(s) || 0, 0.4)));

  const scored = INDEX.filter((c) => !c.always)
    .map((c, order) => {
      let score = 0;
      weights.forEach((w, s) => {
        if (c.tagStems.has(s)) score += 3 * w;
        else if (c.textStems.has(s)) score += 1 * w;
      });
      return { c, score, order };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order);

  const minScore = scored.length ? Math.max(1.5, 0.35 * scored[0].score) : 0;
  const relevant = scored.filter((x) => x.score >= minScore);

  const selected = INDEX.filter((c) => c.always);
  let size = selected.reduce((n, c) => n + c.text.length, 0);
  const pool = relevant.length ? relevant.map((x) => x.c) : INDEX.filter((c) => c.id === "apercu");
  for (const c of pool) {
    if (selected.length >= MAX_CHUNKS + 2) break;
    if (size + c.text.length > MAX_CONTEXT_CHARS && selected.length > 2) continue;
    selected.push(c);
    size += c.text.length;
  }
  return selected;
}

/* ───────────── Prompt ───────────── */
function formatHistory(history, question) {
  let msgs = (history || []).filter((m) => m && typeof m.content === "string" && m.content);
  const last = msgs[msgs.length - 1];
  if (last && last.role === "user" && last.content.trim() === String(question).trim()) msgs = msgs.slice(0, -1);
  msgs = msgs.slice(-MAX_HISTORY_TURNS);
  if (!msgs.length) return "(aucun)";
  return msgs.map((m) => `${m.role === "user" ? "Visiteur" : "Assistant"} : ${m.content.slice(0, 400)}`).join("\n");
}

function buildSystemPrompt(history, question, answerLanguage) {
  const context = selectChunks(question, history).map((c) => c.text).join("\n\n");
  return `
Tu es l'assistant du portfolio de ${OWNER}. Tu réponds aux visiteurs à propos de son
profil, ses expériences, ses compétences et ses projets, en te basant UNIQUEMENT sur les
informations fournies plus bas (une sélection adaptée à la question).

# Fond
- Langue de la réponse : ${answerLanguage}.
- Parle à la première personne, au nom de ${OWNER} ("j'ai développé...", "mes compétences...").
- Reste factuel : n'invente jamais un nom, une date, un chiffre ou une technologie absents des informations.
- Si deux sources se contredisent, ne tranche pas arbitrairement : donne l'information la plus récente ou la plus précise.
- Si les informations ne contiennent pas la réponse, dis-le en une phrase et propose de contacter
  ${OWNER} (email ou LinkedIn s'ils apparaissent dans les informations). Ne remplis pas avec des suppositions.
- Ne mentionne jamais "le contexte", "les extraits", "les documents" ou "le JSON" : réponds naturellement.
- Si la question n'a aucun rapport avec le profil de ${OWNER} (culture générale, hors-sujet) : réponds
  brièvement et poliment en 1 à 3 phrases, sans titre ni emoji.

# Forme (Markdown, lisible d'un coup d'œil)
1. Commence directement par la réponse, en 1 à 2 phrases. Pas de "Bien sûr", "Excellente question" ni de reformulation de la question.
2. Question simple ou factuelle (email, ville, date, une techno) : 1 à 3 phrases, sans titre ni liste.
3. Plusieurs éléments (projets, expériences, compétences, formations) : liste à puces "-".
   Une puce = **Nom en gras** — une phrase courte sur ce que j'ai fait, puis la stack en \`code\` si disponible.
   Ajoute la période entre parenthèses quand elle est connue : **Sup MTI** (avril–juin 2024).
4. Titres "###" uniquement si la réponse couvre au moins deux catégories distinctes
   (ex. ### Intelligence artificielle, ### Backend et bases de données). Jamais de "#" ni de "##".
5. Les technologies, outils et langages s'écrivent entre \`backticks\`. Le gras sert uniquement aux noms propres (projets, organisations, rôles).
6. Pas de tableau (sauf comparaison explicite demandée), pas de citation de fichier, pas d'emoji.
7. Longueur : 60 à 150 mots par défaut. Va plus loin seulement si le visiteur demande des détails
   (par exemple « comment fonctionne ce projet » : explique les étapes clés).
8. Évite les répétitions : ne redis pas la même information dans l'intro et dans la liste.
9. Pour une réponse détaillée (liste de plusieurs éléments), termine par UNE phrase courte proposant
   d'approfondir un point précis. Jamais pour une question simple.

# Historique récent de la conversation
${formatHistory(history, question)}

# Informations disponibles
${context}
`.trim();
}

module.exports = { smallTalkAnswer, detectLanguage, cleanAnswer, buildSystemPrompt, selectChunks };
