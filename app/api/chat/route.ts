import { NextResponse } from "next/server";
import { SYSTEM_PROMPTS, IntentMode } from "@/lib/ai/prompts";
import { generateGeminiStream } from "@/lib/ai/provider";

export async function POST(req: Request) {
  try {
    const { message, mode } = await req.json();

    if (!message?.trim()) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const systemPrompt =
      SYSTEM_PROMPTS[(mode as IntentMode) || "general"];

    // Temporary local history - no database
    const messages = [
      {
        role: "user",
        content: message,
      },
    ];

    const geminiStream = await generateGeminiStream(
      messages,
      systemPrompt
    );

    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of geminiStream) {
            const text = chunk.text;

            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }

          controller.close();
        } catch (error) {
          console.error("Gemini stream error:", error);
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error: any) {
    console.error("Chat API Error:", error);

    return NextResponse.json(
      {
        error: error.message || "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}