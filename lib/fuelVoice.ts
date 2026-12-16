export type FuelEmotion = "excited" | "encouraging" | "calm" | "focused";

export function detectFuelEmotion(text: string): FuelEmotion {
  const lower = text.toLowerCase();
  if (
    text.includes("!") ||
    lower.includes("awesome") ||
    lower.includes("great") ||
    lower.includes("spark") ||
    lower.includes("launch")
  ) {
    return "excited";
  }
  if (
    lower.includes("step") ||
    lower.includes("plan") ||
    lower.includes("budget") ||
    lower.includes("roadmap")
  ) {
    return "focused";
  }
  if (
    lower.includes("don't worry") ||
    lower.includes("take it slow") ||
    lower.includes("breathe") ||
    lower.includes("step by step")
  ) {
    return "calm";
  }
  return "encouraging";
}

function cleanSpeechText(raw: string): string {
  return raw
    .replace(/[*#_`~>-]+/g, " ")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function stopFuelSpeech() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakFuelReply(
  replyText: string,
  options?: { emotion?: FuelEmotion; enabled?: boolean }
) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  if (options?.enabled === false) return;

  const cleaned = cleanSpeechText(replyText);
  if (!cleaned) return;

  window.speechSynthesis.cancel();

  const emotion = options?.emotion ?? detectFuelEmotion(replyText);
  const utterance = new SpeechSynthesisUtterance(cleaned);

  if (emotion === "excited") {
    utterance.rate = 1.03;
    utterance.pitch = 1.18;
    utterance.volume = 1;
  } else if (emotion === "focused") {
    utterance.rate = 0.96;
    utterance.pitch = 1.04;
    utterance.volume = 1;
  } else if (emotion === "calm") {
    utterance.rate = 0.9;
    utterance.pitch = 1.08;
    utterance.volume = 0.95;
  } else {
    utterance.rate = 0.98;
    utterance.pitch = 1.12;
    utterance.volume = 1;
  }

  const voices = window.speechSynthesis.getVoices();
  const preferredVoice =
    voices.find((v) =>
      /female|zira|samantha|heera|neerja|priya|google uk english female/i.test(v.name)
    ) || voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));

  if (preferredVoice) {
    utterance.voice = preferredVoice;
    utterance.lang = preferredVoice.lang;
  } else {
    utterance.lang = "en-IN";
  }

  window.speechSynthesis.speak(utterance);
}