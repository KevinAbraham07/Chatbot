import express from "express";
import model from "../config/gemini.js";

const router = express.Router();

router.post("/", async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Construct a prompt restricting answers to F1
    const prompt = `
You are an F1 expert. Only answer questions related to Formula 1.
If the question is unrelated to F1, respond with "Out of scope".
User question: "${message}"
`;

    const result = await model.generateContent(prompt);
    let geminiReply =
      result?.response?.text() ||
      "The question you have asked is out of scope.";

    const lowerReply = geminiReply.toLowerCase();
    const f1Keywords = [
      "f1",
      "formula 1",
      "grand prix",
      "driver",
      "team",
      "race",
    ];
    if (!f1Keywords.some((kw) => lowerReply.includes(kw))) {
      geminiReply = "Out of scope";
    }

    const reply = [message, geminiReply];
    res.json({ reply });
  } catch (err) {
    console.error("Error in /chat route:", err);
    next(err);
  }
});

export default router;
