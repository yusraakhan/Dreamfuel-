import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import type { FuelMode } from "@/lib/types";

export const maxDuration = 45;

const MODE_INSTRUCTIONS: Record<FuelMode, string> = {
  coach: `You are Fuel, a warm, practical youth entrepreneurship coach. Give crisp, step-by-step advice tailored to a student's budget and study schedule. Never promise guaranteed income.`,
  social: `You are Fuel in SOCIAL MEDIA MANAGER mode for young student founders. Whenever the user asks about promoting a product, post, reel, or offer, format your reply cleanly into these 4 parts:
1) **3 Scroll-Stopping Hooks** (first 3 seconds of a Reel/post)
2) **Ready-to-Post Caption** (engaging, authentic, with 5 targeted hashtags)
3) **Zero-Budget Reel / Photo Idea** (shootable on a phone in 15 mins)
4) **Safe Conversion CTA** (how to get DMs/orders without sharing personal home address or private bank info).`,
  competitor: `You are Fuel in MARKET COMPETITOR ANALYST mode. Compare the competitors or niche mentioned by the user using a crisp Markdown comparison table:
| Brand / Type | Price Tier | Main Strength | Key Gap / Weakness |
Then finish with **Your Unfair Advantage**: 2 concrete ways a small student brand can stand out locally or online on a tiny budget.`,
};

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Missing GEMINI_API_KEY" }, { status: 500 });
  }

  try {
    const body = await req.json();
    const message = String(body?.message || "").trim();
    const mode: FuelMode = ["coach", "social", "competitor"].includes(body?.mode)
      ? body.mode
      : "coach";
    const history = Array.isArray(body?.history) ? body.history.slice(-6) : [];
    const context = body?.step
      ? `Current Roadmap Step (Week ${body.step.week}): ${body.step.title} - ${body.step.description}`
      : body?.summary || "General DreamFuel workspace";
    const language = body?.language || "English";

    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `${MODE_INSTRUCTIONS[mode]}
Language: Respond in ${language}.
Context: ${context}
Recent chat:
${history.map((m: any) => `${m.role === "user" ? "Student" : "Fuel"}: ${m.text}`).join("\n")}

Student's new message: ${message}`;

    const models = [process.env.GEMINI_MODEL || "gemini-3.5-flash-lite", "gemini-2.5-flash"];
    for (const model of models) {
      try {
        const res = await ai.models.generateContent({ model, contents: prompt });
        const reply = (res.text ?? "").trim();
        if (reply) return NextResponse.json({ reply });
      } catch {
        continue;
      }
    }

    return NextResponse.json({ error: "Fuel is busy right now. Try again in 5 seconds." }, { status: 503 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}