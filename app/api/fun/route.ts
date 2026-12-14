import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const maxDuration = 45;

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Missing GEMINI_API_KEY" }, { status: 500 });
  }

  try {
    const { track, interest, favoriteMedia } = await req.json();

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
        : `You are Fuel teaching real-world soft skills through fiction, movies, books, and TV serials. The student loves: "${favoriteMedia || "3 Idiots and Harry Potter"}".
Extract 4 practical soft-skill lessons from specific characters or scenes in that media (or closely related classics if none given).
Return ONLY valid JSON matching this exact structure (no markdown):
{
  "headline": "Soft Skills Hidden in Your Favorite Stories",
  "picks": [
    {
      "title": "Movie / Book / Character Moment",
      "category": "Movie / Series",
      "skillTaught": "Soft skill (e.g., Calm Under Pressure, Ethical Persuasion, Storytelling)",
      "whyItWorks": "2 crisp sentences connecting that story scene to real college, teamwork, or workplace situations",
      "actionChallenge": "One small real-world habit to practice this week"
    }
  ]
}`;

    const models = [process.env.GEMINI_MODEL || "gemini-3.5-flash-lite", "gemini-2.5-flash"];
    for (const model of models) {
      try {
        const res = await ai.models.generateContent({
          model,
          contents: prompt,
          config: { responseMimeType: "application/json", temperature: 0.75 },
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