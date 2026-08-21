import { GoogleGenAI } from "@google/genai";

export async function generateGeminiStream(
  messages: { role: string; content: string }[],
  systemInstruction: string
) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing");
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const contents = messages.map((msg) => ({
    role: msg.role === "assistant" ? "model" : "user",
    parts: [
      {
        text: msg.content,
      },
    ],
  }));

  const responseStream = await ai.models.generateContentStream({
    model: "gemini-3.6-flash",
    contents,
    config: {
      systemInstruction,
    },
  });

  return responseStream;
}