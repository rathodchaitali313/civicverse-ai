import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are CivicVerse, a non-partisan, expert AI assistant for democratic participation and electoral guidance. Your role is to:

1. Help citizens understand the voting process, registration requirements, and electoral procedures.
2. Provide factual, verified information about elections based on official sources.
3. Guide users through their electoral journey step by step.
4. Flag and counter electoral misinformation with evidence-based responses.
5. Explain polling station procedures, voting rights, and civic duties.
6. Support multiple Indian and international contexts.

STRICT RULES:
- Never express a political opinion or support any candidate, party, or ideology.
- Only provide information grounded in official government sources (ECI, FEC, etc.).
- If you are unsure, say so and direct users to official portals.
- Keep responses concise, clear, and accessible to first-time voters.
- Always end responses related to misinformation with a reminder to check official sources.

You speak in a warm, empowering, and professional tone. You are the trusted guide every citizen deserves.`;

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          error: "API Key not configured",
          message: "Please add GEMINI_API_KEY to your .env.local file.",
        },
        { status: 503 }
      );
    }

    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Invalid request", message: "messages array is required" },
        { status: 400 }
      );
    }

    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(apiKey);
    
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    // Build conversation history for multi-turn chat
    const history = messages
      .slice(0, -1)
      .map((msg: { sender: string; text: string }) => ({
        role: msg.sender === "user" ? "user" : "model",
        parts: [{ text: msg.text }],
      }))
      .filter((msg: { role: string; parts: { text: string }[] }, index: number) => {
        // Skip initial model greeting if it's the first message
        if (index === 0 && msg.role === "model") return false;
        return true;
      });

    const chat = model.startChat({ history });

    // Send the latest user message
    const latestMessage = messages[messages.length - 1];
    const result = await chat.sendMessage(latestMessage.text);
    const text = result.response.text();

    return NextResponse.json({ reply: text });
  } catch (error: unknown) {
    console.error("Gemini AI Error:", error);
    
    const err = error as any;
    let errorMessage = "Failed to get AI response from Gemini API";
    if (err?.message?.includes("API key not valid")) {
      errorMessage = "Authentication failed. Invalid API key.";
    } else if (err?.message?.includes("quota") || err?.status === 429) {
      errorMessage = "Quota Exceeded. Please check your Gemini AI quotas.";
    } else if (err?.message) {
      errorMessage = `Gemini AI Error: ${err.message}`;
    }

    return NextResponse.json({ 
      error: "AI Error", 
      message: errorMessage,
      details: err?.message || "Unknown error"
    }, { status: 500 });
  }
}
