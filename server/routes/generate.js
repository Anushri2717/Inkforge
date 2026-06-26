import express from "express";
import Groq from "groq-sdk";
import { buildPrompt } from "../utils/buildPrompt.js";

const router = express.Router();

async function callGroq(prompt) {
  const client = new Groq({ apiKey: process.env.GROQ_API_KEY });
  const response = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 2000,
  });
  const text = response.choices[0].message.content;
  const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  return JSON.parse(cleaned);
}

router.post("/", async (req, res) => {
  const { topic, tone, platforms } = req.body;
  if (!topic || !tone || !platforms?.length)
    return res.status(400).json({ error: "Missing fields" });
  try {
    const data = await callGroq(buildPrompt(topic, tone, platforms));
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.post("/single", async (req, res) => {
  const { topic, tone, platform } = req.body;
  try {
    const data = await callGroq(buildPrompt(topic, tone, [platform]));
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;