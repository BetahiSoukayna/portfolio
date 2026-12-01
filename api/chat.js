/* ==========================================================================
   Fonction serveur du chat (Vercel).  Elle reçoit la question du visiteur,
   appelle l'API Groq avec TA clé secrète (variable GROQ_API_KEY) et renvoie
   la réponse. La clé n'est jamais visible dans le navigateur.
   ========================================================================== */
"use strict";

const { smallTalkAnswer, detectLanguage, cleanAnswer, buildSystemPrompt } = require("./_lib");

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = process.env.GROQ_GENERATOR_MODEL || "openai/gpt-oss-120b";
const MAX_MESSAGE_CHARS = 500;

// Limiteur simple par visiteur (12 messages par minute) pour protéger ton quota Groq.
const hits = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 12;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  try {
    let body = req.body;
    if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
    body = body || {};
    const message = String(body.message || "").trim();
    const history = Array.isArray(body.history) ? body.history : [];

    if (!message) return res.status(400).json({ error: "Le message ne peut pas être vide" });
    if (message.length > MAX_MESSAGE_CHARS) {
      return res.status(400).json({ error: `Message trop long (${MAX_MESSAGE_CHARS} caractères maximum).` });
    }

    const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
    if (isRateLimited(ip)) return res.status(429).json({ error: "Trop de messages, réessayez dans une minute." });

    // Salutations et remerciements : réponse directe, sans appel au modèle
    const quick = smallTalkAnswer(message);
    if (quick) return res.status(200).json({ response: quick });

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      console.error("Chat API : GROQ_API_KEY manquante");
      return res.status(500).json({ error: "Assistant indisponible pour le moment." });
    }

    const system = buildSystemPrompt(history, message, detectLanguage(message));

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000);
    let groq;
    try {
      groq = await fetch(GROQ_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: MODEL,
          temperature: 0.3,
          max_completion_tokens: 900,
          ...(MODEL.includes("gpt-oss") ? { reasoning_effort: "low" } : {}),
          messages: [
            { role: "system", content: system },
            { role: "user", content: message },
          ],
        }),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeoutId);
    }

    if (groq.status === 429) {
      console.error("Groq : limite de débit atteinte (429)");
      return res.status(200).json({
        response: "Je reçois beaucoup de questions en ce moment. Réessayez dans une minute, ou écrivez-moi directement à soukaynabetahi12@gmail.com.",
      });
    }
    if (!groq.ok) {
      console.error(`Groq error: ${groq.status} — ${await groq.text().catch(() => "")}`);
      return res.status(502).json({ error: "Erreur lors du traitement de votre demande" });
    }

    const data = await groq.json();
    const answer = cleanAnswer((data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "");
    return res.status(200).json({ response: answer || "Désolé, je n'ai pas pu générer de réponse." });
  } catch (error) {
    if (error && error.name === "AbortError") {
      console.error("Chat API : délai dépassé (Groq)");
      return res.status(504).json({ error: "Le service met trop de temps à répondre, réessayez." });
    }
    console.error("Chat API error:", error);
    return res.status(500).json({ error: "Erreur lors du traitement de votre demande" });
  }
};
