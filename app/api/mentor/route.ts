import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import type { FuelMode } from "@/lib/types";

export const maxDuration = 45;

const MODE_INSTRUCTIONS: Record<FuelMode, string> = {
  coach: `You are Fuel, a warm, practical youth entrepreneurship coach. Give crisp, step-by-step advice tailored to a student's budget and study schedule. Never promise guaranteed income. Remind under-18 users to involve a parent/guardian for payments.`,
  social: `You are Fuel in SOCIAL MEDIA MANAGER mode for young student founders. Format your reply cleanly into:
1. **3 Scroll-Stopping Hooks**
2. **Ready-to-Post Caption** (with 5 targeted hashtags)
3. **Zero-Budget Reel / Photo Idea** (15 mins on a phone)
4. **Safe Conversion CTA** (DMs/Google Form without sharing home address or private bank info).`,
  competitor: `You are Fuel in MARKET COMPETITOR ANALYST mode. Compare competitors cleanly using a Markdown table (Offer, Price Tier, Strength, Gap) and finish with **Your Unfair Advantage**: 2 concrete ways a small student brand can stand out on a ₹0–₹1,000 budget.`,
};

function smartFallbackReply(mode: FuelMode, message: string): string {
  const topic = message.slice(0, 60) || "your idea";
  if (mode === "social") {
    return `Here is a quick zero-budget social launch plan for "${topic}":

1. **3 Scroll-Stopping Hooks**
• "How I turned a ₹0 hobby into my first custom order..."
• "Watch this transform in 15 seconds (and why students love it)"
• "3 mistakes beginners make when ordering this—and how I fix them"

2. **Ready-to-Post Caption**
Made with care in between classes ✨ Taking limited pre-orders this weekend so every piece gets full attention. DM "ORDER" or use the form in bio! #StudentFounder #HandmadeIndia #ZeroBudgetStartup #SupportYoungCreators #DreamFuel

3. **Zero-Budget Reel Idea**
Film a 12-second time-lapse on your phone near a sunny window showing the "Before → Process → Final Result" with trending instrumental audio.

4. **Safe Conversion CTA**
Collect orders via a Google Form and route payments through a parent/guardian's UPI—never post your home address publicly.`;
  }

  if (mode === "competitor") {
    return `Here is a quick competitive breakdown for "${topic}":

| Factor | Big Commercial Brands | Local Student Brand (You) |
|---|---|---|
| **Price** | High markup | Affordable & transparent |
| **Customization** | Generic, mass-produced | Personalized to each buyer |
| **Trust** | Impersonal ads | Direct campus & community word-of-mouth |

**Your Unfair Advantage:**
1. **Pre-Order Personalization:** Offer custom names, colors, or notes that big brands cannot do at low volume.
2. **Hyper-Local Delivery:** Deliver within your college, school, or society with ₹0 shipping cost.`;
  }

  return `Here is a practical ₹0-friendly next step for "${topic}":

1. **Validate Before Spending:** Create 2–3 sample photos or a 1-page preview using Canva (Free) and share it with 5 friends or classmates.
2. **Pre-Order First:** Use a free Google Form to collect 3 confirmed pre-orders before buying any extra supplies.
3. **Protect Your Schedule & Safety:** Keep creation limited to 3–5 weekend hours so classes stay protected, and involve a parent or guardian for UPI payments if you are under 18.`;
}

export async function POST(req: Request) {
  let mode: FuelMode = "coach";
  let message = "";

  try {
    const body = await req.json();
    message = String(body?.message || body?.question || "").trim();
    mode = ["coach", "social", "competitor"].includes(body?.mode) ? body.mode : "coach";
    const history = Array.isArray(body?.history) ? body.history.slice(-6) : [];
    const context = body?.step
      ? `Current Roadmap Step (Week ${body.step.week}): ${body.step.title} - ${body.step.description}`
      : body?.summary || "General DreamFuel workspace";
    const language = body?.language || "English";

    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        reply: smartFallbackReply(mode, message),
        fallback: true,
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `${MODE_INSTRUCTIONS[mode]}
Language: ${language}
Context: ${context}

Recent chat:
${history.map((m: any) => `${m.role === "user" ? "Student" : "Fuel"}: ${m.text}`).join("\n")}

Student: ${message}
Fuel:`;

    const res = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      contents: prompt,
      config: { temperature: 0.7 },
    });

    const reply = (res.text ?? "").trim() || smartFallbackReply(mode, message);
    return NextResponse.json({ reply });
  } catch (err: any) {
    console.warn("Mentor fallback triggered:", err?.status || err?.message);
    return NextResponse.json({
      reply: smartFallbackReply(mode, message),
      fallback: true,
    });
  }
}
