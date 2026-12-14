import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const maxDuration = 45;

const BACKUP_PICKS = [
  {
    title: "3 Idiots",
    category: "Movie",
    skillTaught: "Calm Problem Solving & Empathy",
    whyItWorks: "Demonstrates how staying authentic, speaking with calm conviction, and supporting peers overcomes extreme academic and life pressure.",
    actionChallenge: "Explore Character Lessons"
  },
  {
    title: "Talvar",
    category: "Movie",
    skillTaught: "Logical Persuasion & Poise",
    whyItWorks: "Models how to present evidence with quiet composure, careful listening, and structured reasoning even when others are emotional.",
    actionChallenge: "Explore Character Lessons"
  },
  {
    title: "Kahaani",
    category: "Movie",
    skillTaught: "Composure & Analytical Focus",
    whyItWorks: "Shows how staying observant, calm under acute pressure, and choosing when to speak commands the entire room.",
    actionChallenge: "Explore Character Lessons"
  },
  {
    title: "Zindagi Na Milegi Dobara",
    category: "Movie",
    skillTaught: "Emotional Regulation & Boundaries",
    whyItWorks: "Highlights how facing personal anxieties, open communication, and setting respectful boundaries enriches relationships.",
    actionChallenge: "Explore Character Lessons"
  }
];

const BACKUP_DETAILS: Record<string, any> = {
  "3 Idiots": {
    title: "3 Idiots",
    overview: "A masterclass in genuine learning, emotional intelligence, and persuasive leadership under pressure.",
    characterLessons: [
      {
        characterName: "Rancho (Phunsukh Wangdu)",
        trait: "Calm Problem Solving & Persuasion",
        sceneObservation: "When faced with intense scrutiny or harsh questions, he pauses, smiles, and uses simple analogies to win people over.",
        howToApply: "Avoid rushing your replies when tested. Speak plainly, focus on helping others, and maintain a warm, welcoming posture."
      },
      {
        characterName: "Farhan Qureshi",
        trait: "Courageous & Honest Communication",
        sceneObservation: "His emotional but respectful conversation with his father about his passion for photography.",
        howToApply: "When asserting your boundaries, speak from the heart, state your reasons without aggression, and acknowledge their care."
      }
    ],
    weeklyPractice: "Think of one complex thing you know well; explain it to a friend in under 60 seconds using only everyday examples."
  },
  "Talvar": {
    title: "Talvar",
    overview: "An outstanding study in analytical objectivity, controlled speech, and structured persuasion.",
    characterLessons: [
      {
        characterName: "Ashwin Kumar",
        trait: "Evidence-Based Calm & Poise",
        sceneObservation: "Presenting findings in heated department meetings without raising his voice, relying purely on facts and structure.",
        howToApply: "When convincing others, state facts and outcomes instead of emotional opinions. Let your calm pacing do the work."
      }
    ],
    weeklyPractice: "Practice listening completely for 2 minutes before making your point in any disagreement today."
  },
  "Kahaani": {
    title: "Kahaani",
    overview: "A powerful demonstration of quiet resilience, high social awareness, and emotional composure.",
    characterLessons: [
      {
        characterName: "Vidya Bagchi",
        trait: "Quiet Resilience & Room Observation",
        sceneObservation: "Navigating unpredictable surroundings by speaking selectively, listening carefully, and never showing panic.",
        howToApply: "Under pressure, take a slow breath. You don't need to fill every silence; observe the room first."
      }
    ],
    weeklyPractice: "Audit your body language today: keep shoulders relaxed, maintain gentle eye contact, and pause before replying."
  },
  "Zindagi Na Milegi Dobara": {
    title: "Zindagi Na Milegi Dobara",
    overview: "A rich narrative about emotional regulation, vulnerable connection, and personal boundaries.",
    characterLessons: [
      {
        characterName: "Imran Habib",
        trait: "Vulnerable & Respectful Communication",
        sceneObservation: "Addressing deep-seated family tensions honestly while choosing peace over lingering resentment.",
        howToApply: "Express your boundaries calmly. Focus on how you feel rather than blaming others."
      }
    ],
    weeklyPractice: "Express gratitude or state a gentle preference clearly without over-explaining."
  }
};

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;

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

    if (track === "media-detail" && selectedTitle) {
      if (BACKUP_DETAILS[selectedTitle]) {
        return NextResponse.json(BACKUP_DETAILS[selectedTitle]);
      }

      if (!apiKey) {
        return NextResponse.json(BACKUP_DETAILS["3 Idiots"]);
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are Fuel, a warm, encouraging soft-skill mentor analyzing "${selectedTitle}" (${mediaLanguage}, ${genre}) for a student growing in these areas: ${challenges.join(", ") || "confident communication, composure, and perspective"}.
Break down how watching/reading "${selectedTitle}" builds these interpersonal superpowers through specific characters and scenes.
Return ONLY valid JSON:
{
  "title": "${selectedTitle}",
  "overview": "2 uplifting sentences on why this story inspires personal growth.",
  "characterLessons": [
    {
      "characterName": "Exact character name",
      "trait": "Positive superpower they demonstrate (e.g. Calm Composure, Active Listening, Clear Persuasion)",
      "sceneObservation": "How this character handles key moments with grace, clarity, or strategy",
      "howToApply": "How the student can practice this positive habit in daily life or team work"
    }
  ],
  "weeklyPractice": "One small, encouraging 7-day real-world practice inspired by this story"
}`;

      try {
        const res = await ai.models.generateContent({
          model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
          contents: prompt,
          config: { responseMimeType: "application/json", temperature: 0.7 },
        });
        const clean = (res.text ?? "").trim().replace(/^```(?:json)?/i, "").replace(/```$/, "");
        return NextResponse.json(JSON.parse(clean));
      } catch {
        return NextResponse.json(BACKUP_DETAILS["3 Idiots"]);
      }
    }

    // Recommendation track
    if (!apiKey) {
      return NextResponse.json({
        headline: "Stories That Inspire Your Growth",
        picks: BACKUP_PICKS
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are Fuel, an uplifting soft-skill & personal growth mentor.
A student shared:
- Soft skill challenges they want to grow in: ${challenges.length ? challenges.join(", ") : "Speaking with calm confidence, staying concise, and persuading thoughtfully"}
- Preferred Language: ${mediaLanguage}
- Preferred Genre: ${genre}
- Favorite Movies/Books/Series: ${favoriteMedia || "Not specified"}

Recommend 4 specific Movies, Web Series, or Novels in ${mediaLanguage} (${genre}) that model those positive interpersonal skills and match their taste.
Return ONLY valid JSON:
{
  "headline": "Stories That Inspire Your Growth",
  "picks": [
    {
      "title": "Exact Title Name",
      "category": "Movie / Series / Book",
      "skillTaught": "Positive skills built (e.g. Calm Confidence & Persuasion)",
      "whyItWorks": "2 encouraging sentences explaining what positive habits this story models and why it fits their taste",
      "actionChallenge": "Explore Character Lessons"
    }
  ]
}`;

    try {
      const res = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json", temperature: 0.7 },
      });
      const clean = (res.text ?? "").trim().replace(/^```(?:json)?/i, "").replace(/```$/, "");
      const parsed = JSON.parse(clean);
      return NextResponse.json(parsed);
    } catch {
      return NextResponse.json({
        headline: "Stories That Inspire Your Growth",
        picks: BACKUP_PICKS
      });
    }
  } catch {
    return NextResponse.json({
      headline: "Stories That Inspire Your Growth",
      picks: BACKUP_PICKS
    });
  }
}