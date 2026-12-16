export type FuelTone = "excited" | "mentor" | "gentle" | "hook";
export type FuelEmotion = FuelTone;

type SpeechChunk = {
  text: string;
  tone: FuelTone;
  pauseAfterMs: number;
};

let activeToken = 0;
let currentAudio: HTMLAudioElement | null = null;

function stripMarkdownAndEmoji(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/^[-*•]\s+/gm, "")
    .replace(/\d+\.\s+/g, "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/[|]/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

function detectChunkTone(chunk: string, isFirst: boolean): FuelTone {
  const lower = chunk.toLowerCase();
  if (isFirst || chunk.trim().endsWith("?")) return "hook";
  if (
    chunk.includes("!") ||
    /\b(awesome|great|love that|spark|win|bold|amazing)\b/i.test(lower)
  ) {
    return "excited";
  }
  if (/\b(worry|slow|pressure|step by step|easy|start small)\b/i.test(lower)) {
    return "gentle";
  }
  return "mentor";
}

function buildConversationalChunks(replyText: string): SpeechChunk[] {
  const clean = stripMarkdownAndEmoji(replyText);
  if (!clean) return [];

  const rawSentences = clean
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const pieces: string[] = [];
  for (const sentence of rawSentences) {
    if (sentence.length <= 125) {
      pieces.push(sentence);
    } else {
      const clauses = sentence
        .split(/,\s+|;\s+|\s+—\s+|\s+-\s+/)
        .map((c) => c.trim())
        .filter(Boolean);
      let buf = "";
      for (const c of clauses) {
        if (!buf) {
          buf = c;
        } else if ((buf + ", " + c).length <= 125) {
          buf += ", " + c;
        } else {
          pieces.push(buf);
          buf = c;
        }
      }
      if (buf) pieces.push(buf);
    }
  }

  return pieces.slice(0, 7).map((part, idx) => {
    const tone = detectChunkTone(part, idx === 0);
    const endsWithQuestion = part.trim().endsWith("?");
    const pauseAfterMs = endsWithQuestion ? 340 : tone === "gentle" ? 300 : 210;
    return { text: part, tone, pauseAfterMs };
  });
}

function applyToneToUtterance(u: SpeechSynthesisUtterance, tone: FuelTone) {
  if (tone === "hook") {
    u.rate = 0.96;
    u.pitch = 1.14;
    u.volume = 1;
  } else if (tone === "excited") {
    u.rate = 1.01;
    u.pitch = 1.16;
    u.volume = 1;
  } else if (tone === "gentle") {
    u.rate = 0.88;
    u.pitch = 1.05;
    u.volume = 0.94;
  } else {
    u.rate = 0.93;
    u.pitch = 1.08;
    u.volume = 0.98;
  }

  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) =>
      /natural|neural|aria|jenny|sonia|samantha|zira|neerja|heera/i.test(v.name)
    ) ||
    voices.find((v) => /female/i.test(v.name)) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));

  if (preferred) {
    u.voice = preferred;
    u.lang = preferred.lang;
  } else {
    u.lang = "en-IN";
  }
}

export function stopFuelSpeech() {
  activeToken += 1;
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {}
    currentAudio = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}

function speakChunksWithBrowser(chunks: SpeechChunk[], token: number) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

  let i = 0;

  const next = () => {
    if (token !== activeToken || i >= chunks.length) return;
    const item = chunks[i++];

    const u = new SpeechSynthesisUtterance(item.text);
    applyToneToUtterance(u, item.tone);

    u.onend = () => {
      if (token !== activeToken) return;
      setTimeout(next, item.pauseAfterMs);
    };

    u.onerror = () => {
      if (token !== activeToken) return;
      setTimeout(next, 150);
    };

    try {
      window.speechSynthesis.speak(u);
    } catch {
      setTimeout(next, 150);
    }
  };

  next();
}

export async function speakFuelReply(
  replyText: string,
  options?: { enabled?: boolean; tone?: FuelTone; emotion?: FuelTone }
) {
  if (options?.enabled === false) return;
  stopFuelSpeech();

  const myToken = activeToken;
  const chunks = buildConversationalChunks(replyText);
  if (chunks.length === 0) return;

  const spokenScript = chunks.map((c) => c.text).join(" ");
  const requestedTone = options?.tone ?? options?.emotion ?? chunks[0].tone;

  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: spokenScript,
        tone: requestedTone,
      }),
    });

    if (res.ok && myToken === activeToken) {
      const blob = await res.blob();
      if (blob.size > 0 && myToken === activeToken) {
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        currentAudio = audio;
        audio.onended = () => {
          URL.revokeObjectURL(url);
          if (currentAudio === audio) currentAudio = null;
        };
        audio.onerror = () => {
          URL.revokeObjectURL(url);
          if (currentAudio === audio) currentAudio = null;
          if (myToken === activeToken) speakChunksWithBrowser(chunks, myToken);
        };
        await audio.play();
        return;
      }
    }
  } catch {
    // Fallback to chunked browser speech
  }

  if (myToken === activeToken) {
    speakChunksWithBrowser(chunks, myToken);
  }
}