import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const maxDuration = 60;

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Server is missing GEMINI_API_KEY." }, { status: 500 });
  }

  try {
    const { input, result, doneSteps = [], reflection = "", language = "English" } = await req.json();

    if (!reflection.trim()) {
      return NextResponse.json({ error: "Please write a short note about how your week went." }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are Fuel, DreamFuel's practical business mentor for teenagers and young adults in India. Reply in ${language}.

Student profile: ${JSON.stringify(input ?? {})}
Current roadmap JSON: ${JSON.stringify(result ?? {})}
Steps the student already finished: ${JSON.stringify(doneSteps)}
Student's reflection on this week: "${reflection.slice(0, 500)}"

TASK:
Update the roadmap for NEXT week based on the student's reflection and completed steps:
1. Keep the exact same JSON structure and keys as the Current roadmap JSON (summary, ideas, budget_plan, weekly_schedule, target_audience, marketing_steps, trends, action_roadmap, safety_notes).
2. In "action_roadmap", remove or replace the steps already finished, carry unfinished steps forward, and reduce the workload/hours if the student mentioned exams, illness, or being busy.
3. Update "summary" briefly to acknowledge their progress and next week's adjusted focus.
4. Keep all advice realistic, free/low-cost in Indian rupees (₹), and safe for students.

Return ONLY the raw JSON object starting with { and ending with }. No markdown fences, no extra text.`;

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: prompt,
      config: { temperature: 0.5 },
    });

    const raw = (response.text ?? "").replace(/```json|```/g, "").trim();
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start === -1 || end === -1) throw new Error("Invalid JSON from AI");

    const updatedRoadmap = JSON.parse(raw.slice(start, end + 1));
    return NextResponse.json({ result: updatedRoadmap });
  } catch (err: any) {
    console.error("Check-in error:", err?.message ?? err);
    if (err?.status === 429) {
      return NextResponse.json({ error: "Free AI limit reached. Try again in a minute." }, { status: 429 });
    }
    return NextResponse.json({ error: "Could not update the plan right now. Try again." }, { status: 500 });
  }
}