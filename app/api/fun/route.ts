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
      challenges = [],
      mediaLanguage = "Hindi & English",
      genre = "Any Genre",
      favoriteMedia = "",
      selectedTitle = "",
    } = body;

    const ai = new GoogleGenAI({ apiKey });
    let prompt = "";

    const positiveToneRule = `STRICT TONE RULE: Never use negative, judgmental, or deficit words (avoid words like "weakness", "flaw", "poor", "failure", "bad at"). Always frame every insight around growth, strengths, composure, and positive skill-building.`;

    if (track === "media-detail" && selectedTitle) {
      prompt = `You are Fuel, a warm, encouraging soft-skill mentor analyzing "${selectedTitle}" (${mediaLanguage}, ${genre}) for a student who wants to grow in these areas: ${challenges.join(", ") || "confident communication and calm presence"}.
${positiveToneRule}
Break down how watching/reading "${selectedTitle}" builds these interpersonal superpowers through specific characters and scenes.
Return ONLY valid JSON:
{
  "title": "${selectedTitle}",
  "overview": "2 uplifting sentences on why this story is inspiring for their personal growth.",
  "characterLessons": [
    {
      "characterName": "Exact character name",
      "trait": "Positive superpower they demonstrate (e.g. Calm Composure, Thoughtful Listening, Clear Persuasion)",
      "sceneObservation": "How this character handles key moments with grace, clarity, or strategy",
      "howToApply": "How the student can practice this positive habit in college, interviews, or daily talks"
    }
  ],
  "weeklyPractice": "One small, encouraging 7-day real-world practice inspired by this story"
}`;
    } else {
      prompt = `You are Fuel, an uplifting soft-skill & personal growth mentor.
A student shared:
- Everyday communication/confidence challenges they feel and want to grow past: ${challenges.length ? challenges.join(", ") : "Speaking with calm confidence, staying concise, and persuading thoughtfully"}
- Preferred Language for Movies/Books/Shows: ${mediaLanguage}
- Preferred Genre: ${genre}
- Favorite Movies/Books/Series they already enjoy: ${favoriteMedia || "Not specified"}
${positiveToneRule}

Recommend 4 specific Movies, Web Series, or Novels in ${mediaLanguage} (${genre}) that model those exact positive skills and match their taste.
Return ONLY valid JSON:
{
  "headline": "Stories That Inspire Your Next Level",
  "picks": [
    {
      "title": "Exact Movie / Series / Book Name",
      "category": "Movie / Series / Book",
      "skillTaught": "Positive skills you will build (e.g. Calm Confidence & Persuasion)",
      "whyItWorks": "2 encouraging sentences explaining what positive habits this story models and why it fits their taste",
      "actionChallenge": "Click to explore character breakdown"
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