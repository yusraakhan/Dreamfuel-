import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const maxDuration = 45;

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Missing GEMINI_API_KEY" }, { status: 500 });
  }

  try {
    const body = await req.json();
    const {
      track,
      interest,
      weaknesses = [],
      mediaLanguage = "Hindi & English",
      genre = "Any",
      favoriteMedia = "",
      selectedTitle = "",
    } = body;

    const ai = new GoogleGenAI({ apiKey });
    let prompt = "";

    if (track === "hobbies") {
      prompt = `You are Fuel in "Build Skills, Not a Business" mode for students. Recommend 4 high-ROI hobbies that cost strictly ₹0 (zero rupees) to start, tailored to a student interested in: "${interest || "creativity, logic, and communication"}".
Return ONLY valid JSON:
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
}`;
    } else if (track === "media-detail" && selectedTitle) {
      prompt = `You are Fuel, a soft-skill coach analyzing "${selectedTitle}" (${mediaLanguage}, ${genre}) for a student who wants to overcome these weaknesses: ${weaknesses.join(", ") || "confidence and communication"}.
Break down how watching/reading "${selectedTitle}" builds those exact soft skills through specific characters and scenes.
Return ONLY valid JSON:
{
  "title": "${selectedTitle}",
  "overview": "2 sentences on why this story is a masterclass for their specific weaknesses.",
  "characterLessons": [
    {
      "characterName": "Exact character name",
      "trait": "Soft skill they demonstrate (e.g. Controlled Silence, Calm Persuasion, Poker Face)",
      "sceneObservation": "What this character does in a key moment and how they handle pressure/people",
      "howToApply": "How the student can copy this exact behavior in college, interviews, or daily talks"
    }
  ],
  "weeklyPractice": "One concrete 7-day real-world exercise inspired by this story"
}`;
    } else {
      prompt = `You are Fuel, a smart soft-skill & personal growth mentor.
A student shared:
- Weaknesses they want to fix: ${weaknesses.length ? weaknesses.join(", ") : "Lack of confidence, overtalking, trouble convincing people"}
- Preferred Language for Movies/Books/Shows: ${mediaLanguage}
- Preferred Genre: ${genre}
- Favorite Movies/Books/Series they already like (use this to match their taste!): ${favoriteMedia || "Not specified"}

Recommend 4 specific Movies, Web Series, or Novels in ${mediaLanguage} (${genre} genre) that directly help fix those exact weaknesses.
Return ONLY valid JSON:
{
  "headline": "Stories That Will Upgrade Your Soft Skills",
  "picks": [
    {
      "title": "Exact Movie / Series / Book Name",
      "category": "Movie / Series / Book",
      "skillTaught": "Exact weaknesses fixed (e.g. Concise Speaking & Persuasion)",
      "whyItWorks": "2 crisp sentences explaining what soft skills this title builds and why it fits their taste",
      "actionChallenge": "Click to unlock character-by-character breakdown"
    }
  ]
}`;
    }

    const models = [process.env.GEMINI_MODEL || "gemini-2.5-flash"];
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
        return NextResponse.json(parsed);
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