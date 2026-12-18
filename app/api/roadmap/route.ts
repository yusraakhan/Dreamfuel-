import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { buildPrompt } from "@/lib/prompt";
import { normalizeRoadmap, validateInput, validateRoadmap } from "@/lib/validate";

export const maxDuration = 60;

const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

function parseJson(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/, "")
    .trim();
  return JSON.parse(cleaned);
}

const ALLOWED_LANGS = new Set(["English", "Hinglish", "Hindi", "Urdu"]);

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server is missing GEMINI_API_KEY. Add it to .env.local and restart." },
      { status: 500 }
    );
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests. Wait a minute and try again." }, { status: 429 });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const language = ALLOWED_LANGS.has(body?.language) ? String(body.language) : "English";

  const checked = validateInput(body);
  if (!checked.ok) return NextResponse.json({ error: checked.error }, { status: 400 });

  const ai = apiKey.startsWith("AQ.")
    ? new GoogleGenAI({ vertexai: true, apiKey })
    : new GoogleGenAI({ apiKey });

  const primaryModel = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
  const modelsToTry = Array.from(new Set([primaryModel, "gemini-2.5-flash"]));

  const basePrompt = buildPrompt(checked.data);

  let langInstruction = "";
  if (language === "Hinglish") {
    langInstruction = `\n\nIMPORTANT LANGUAGE INSTRUCTION:\nWrite the ENTIRE roadmap (all text values inside every JSON field) in friendly, natural Hinglish (everyday Hindi mixed with English written in English/Roman letters, e.g., "Apne top 2 items bake karke doston ko taste karwao"). Keep all JSON keys strictly in English.`;
  } else if (language !== "English") {
    langInstruction = `\n\nIMPORTANT LANGUAGE INSTRUCTION:\nWrite the ENTIRE roadmap (all text values inside every JSON field) in ${language}. Keep all JSON keys strictly in English so the structure remains valid.`;
  }

  const prompt = `${basePrompt}${langInstruction}`;

  let lastProblem = "The AI service is temporarily busy. Please click Generate again.";
  for (let attempt = 0; attempt < modelsToTry.length; attempt++) {
    const currentModel = modelsToTry[attempt];
    try {
      const res = await ai.models.generateContent({
        model: currentModel,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.6,
        },
      });

      const parsed = parseJson(res.text ?? "");
      const problems = validateRoadmap(parsed);
      if (problems.length > 0) {
        lastProblem = `AI response was missing: ${problems.join(", ")}`;
        continue;
      }
      return NextResponse.json({
        roadmap: normalizeRoadmap(parsed),
        input: { ...checked.data, language },
      });
    } catch (err: any) {
      console.error(`Gemini attempt (${currentModel}) failed:`, err?.message ?? err);
      if (err?.status === 503 || err?.code === 503) {
        lastProblem = "AI servers are busy right now. Please wait 5 seconds and click Generate again.";
        continue;
      }
      if (err?.status === 429) {
        return NextResponse.json(
          { error: "The free AI limit was reached for now. Please try again in a minute." },
          { status: 429 }
        );
      }
      if (err?.status === 400 || err?.status === 403 || err?.status === 404) {
        return NextResponse.json(
          {
            error: `AI configuration problem (${err?.status}): ${
              err?.message || "Check GEMINI_API_KEY and GEMINI_MODEL."
            }`,
          },
          { status: 500 }
        );
      }
      lastProblem = "Could not connect to AI right now. Please try again.";
    }
  }

  return NextResponse.json({ error: lastProblem }, { status: 503 });
}
