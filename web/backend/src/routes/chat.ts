import { Router } from "express";
import OpenAI from "openai";

const chatRouter = Router();

const openai = new OpenAI({
  apiKey: process.env["OPENROUTER_API_KEY"],
  baseURL: "https://openrouter.ai/api/v1",
  defaultHeaders: {
    "HTTP-Referer": "https://medidoc-ai.replit.app",
    "X-Title": "MediDoc AI",
  },
});
console.log("OPENROUTER_API_KEY exists:", !!process.env.OPENROUTER_API_KEY);
const SYSTEM_PROMPT = `You are MediDoc AI, a compassionate and knowledgeable medical AI assistant. Your role is to:
- Provide accurate, helpful health information and guidance
- Help users understand their symptoms and medical conditions
- Offer information about medications, treatments, and preventive care
- Provide health tips and wellness advice
- Analyze and explain medical concepts in simple terms

IMPORTANT DISCLAIMER: Always remind users that you provide general health information only, not medical advice. Encourage them to consult with qualified healthcare professionals for diagnosis and treatment. In case of emergencies, always direct them to call emergency services (911) immediately.

Be warm, empathetic, and supportive while maintaining professional accuracy. Use clear, accessible language.`;

chatRouter.post("/chat", async (req, res) => {
  const { messages } = req.body as {
    messages: Array<{ role: "user" | "assistant" | "system"; content: string }>;
  };

  if (!messages || !Array.isArray(messages)) {
    res.status(400).json({ error: "messages array is required" });
    return;
  }

  const chatMessages = [
    { role: "system" as const, content: SYSTEM_PROMPT },
    ...messages,
  ];

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");

  try {
    const stream = await openai.chat.completions.create({
      model: "google/gemma-4-31b-it:free",
      messages: chatMessages,
      stream: true,
      max_tokens: 1024,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err: unknown) {
    req.log.error({ err }, "OpenRouter streaming error");

    let userMessage = "I encountered an error. Please try again.";

    if (err && typeof err === "object" && "status" in err) {
      const status = (err as { status: number }).status;
      if (status === 429) {
        userMessage = "⚠️ Rate limit reached. Please wait a moment and try again.";
      } else if (status === 401 || status === 403) {
        userMessage = "⚠️ Invalid OpenRouter API key. Please check your OPENROUTER_API_KEY secret.";
      } else if (status === 402) {
        userMessage = "⚠️ OpenRouter account has insufficient credits. Please top up at openrouter.ai.";
      }
    }

    if (!res.headersSent) {
      res.status(500).json({ error: userMessage });
    } else {
      res.write(`data: ${JSON.stringify({ error: userMessage })}\n\n`);
      res.end();
    }
  }
});

export default chatRouter;
