import { NextRequest, NextResponse } from "next/server";

type FuelTone = "excited" | "mentor" | "gentle" | "hook";

function toneStylePrompt(tone: FuelTone): string {
  if (tone === "excited") {
    return "Speak with warm, upbeat energy and genuine excitement like an encouraging young startup mentor talking one-to-one.";
  }
  if (tone === "gentle") {
    return "Speak calmly, warmly, and reassuringly, taking natural unhurried pauses like a supportive mentor helping someone start step by step.";
  }
  if (tone === "hook") {
    return "Speak with an engaging, curious, friendly opening tone as if starting a real one-to-one conversation.";
  }
  return "Speak naturally, crisply, and conversationally with warm expression—never like a monotone text reader.";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = typeof body?.text === "string" ? body.text.trim() : "";
    const tone: FuelTone =
      body?.tone === "excited" ||
      body?.tone === "gentle" ||
      body?.tone === "hook" ||
      body?.tone === "mentor"
        ? body.tone
        : "mentor";

    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { fallback: "browser", reason: "GEMINI_API_KEY not configured" },
        { status: 503 }
      );
    }

    const clippedText = text.slice(0, 1200);
    const prompt = `${toneStylePrompt(tone)} Read the following mentor message aloud naturally:\n\n"${clippedText}"`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName: "Aoede",
                },
              },
            },
          },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      return NextResponse.json(
        { fallback: "browser", detail: errText.slice(0, 200) },
        { status: 502 }
      );
    }

    const data = await response.json();
    const inlineData =
      data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;

    if (!inlineData?.data) {
      return NextResponse.json(
        { fallback: "browser", reason: "No audio returned" },
        { status: 502 }
      );
    }

    const mimeType = inlineData.mimeType || "audio/wav";
    const audioBuffer = Buffer.from(inlineData.data, "base64");

    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ fallback: "browser" }, { status: 500 });
  }
}