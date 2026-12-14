import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const maxDuration = 45;

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Missing GEMINI_API_KEY" }, { status: 500 });
  }

  try {
    const { track, interest, weaknesses } = await req.json();

    const ai = new GoogleGenAI({ apiKey });
    const prompt =
      track === "hobbies"
        ? `You are Fuel in "Build Skills, Not a Business" mode for students. Recommend 4 high-ROI hobbies that cost strictly ₹0 (zero rupees) to start, tailored to a student interested in: "${interest || "creativity, logic, and communication"}".
Return ONLY valid JSON matching this exact structure (no markdown):
{
  "headline": "Short inspiring 4-6 word title",
  "picks": [
    {
      "title": "Hobby name",
      "category": "Zero-Cost Hobby",
      "skillTaught": "Core career/life skill built",
      "whyItWorks": "2 crisp sentences on why this hobby has massive ROI without spending any money",
      "actionChallenge": "One specific 15-minute micro-challenge they can do today"
    }
  ]
}`
        : `You are Fuel, an empathetic soft-skill mentor who prescribes specific movies, TV series, and fictional books to fix real communication and personality struggles.
The student shared these weaknesses / struggles: "${weaknesses || "Struggles to speak confidently, talks too fast or too much under pressure, and finds it hard to convince people"}".

Recommend 4 specific, well-known Movies, TV Serials, or Fictional Books (mix of Indian and global titles) that directly target and heal these exact weaknesses.
Return ONLY valid JSON matching this exact structure (no markdown):
{
  "headline": "Watch & Read These to Level Up Your Soft Skills",
  "picks": [
    {
      "title": "Movie / Book / TV Series Name",
      "category": "Movie / Series",
      "skillTaught": "Exact Weakness Fixed -> Skill Built (e.g., Over-talking -> Measured, Powerful Speech)",
      "whyItWorks": "2 crisp sentences explaining which character or scene to observe and how it teaches them to overcome their exact weakness.",
      "actionChallenge": "One specific real-life observation or mirror/conversation drill to practice right after watching/reading"
    }
  ]
}`;

    const models = [process.env.GEMINI_MODEL || "gemini-2.5-flash", "gemini-3.5-flash-lite"];
    for (const model of models) {
      try {
        const res = await ai.models.generateContent({
          model,
          contents: prompt,
          config: { responseMimeType: "application/json", temperature: 0.7 },
        });
        const clean = (res.text ?? "")
          .trim()
          .replace(/^```(?:json)?/i, "")
          .replace(/```$/, "");
        const parsed = JSON.parse(clean);
        if (Array.isArray(parsed?.picks) && parsed.picks.length > 0) {
          return NextResponse.json(parsed);
        }
      } catch {
        continue;
      }
    }

    return NextResponse.json(
      { error: "Fuel is busy right now. Please try again in 5 seconds." },
      { status: 503 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}