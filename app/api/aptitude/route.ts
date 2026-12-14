import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import type { AptitudeDimension, AptitudeResult } from "@/lib/types";

export const maxDuration = 45;

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Missing GEMINI_API_KEY" }, { status: 500 });
  }

  try {
    const { answers, scores, age } = (await req.json()) as {
      answers: { question: string; choice: string; dimension: AptitudeDimension }[];
      scores: Record<AptitudeDimension, number>;
      age?: number;
    };

    const sorted = (Object.entries(scores) as [AptitudeDimension, number][]).sort(
      (a, b) => b[1] - a[1]
    );
    const topStrengths = sorted.slice(0, 2).map(([dim]) => dim);

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are Fuel, an expert youth career and startup aptitude profiler.
A student (age ${age || "16-22"}) completed a scenario-based aptitude test.
Dimension scores (out of 15): ${JSON.stringify(scores)}
Top 2 strengths: ${topStrengths.join(" & ")}
User's choices: ${answers.map((a) => `- ${a.question} -> "${a.choice}"`).join("\n")}

Return ONLY valid JSON matching this exact structure (no markdown):
{
  "personaTitle": "Catchy 3-5 word Founder Archetype title",
  "summary": "2 encouraging, specific sentences explaining why their instincts fit young entrepreneurship.",
  "recommendedSkills": ["Pick 3 to 4 exact matches from: Drawing / Art, Graphic design, Video editing, Photography, Coding / Web, Writing, Social media, Music / Singing, Cooking / Baking, Crafts / Handmade, Fitness / Sports, Teaching / Tutoring, Gaming, Public speaking"]
}`;

    const models = [process.env.GEMINI_MODEL || "gemini-3.5-flash-lite", "gemini-2.5-flash"];
    let parsed: any = null;

    for (const model of models) {
      try {
        const res = await ai.models.generateContent({
          model,
          contents: prompt,
          config: { responseMimeType: "application/json", temperature: 0.6 },
        });
        const clean = (res.text ?? "").trim().replace(/^```(?:json)?/i, "").replace(/```$/, "");
        parsed = JSON.parse(clean);
        break;
      } catch {
        continue;
      }
    }

    if (!parsed) {
      throw new Error("AI profiler temporarily busy");
    }

    const result: AptitudeResult = {
      topStrengths,
      scores,
      recommendedSkills: Array.isArray(parsed.recommendedSkills) ? parsed.recommendedSkills.slice(0, 4) : ["Social media", "Writing"],
      personaTitle: parsed.personaTitle || "Emerging Young Innovator",
      summary: parsed.summary || "You have strong practical instincts for spotting opportunities and taking action.",
      completedAt: new Date().toISOString(),
    };

    return NextResponse.json({ result });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Could not evaluate aptitude test." },
      { status: 500 }
    );
  }
}