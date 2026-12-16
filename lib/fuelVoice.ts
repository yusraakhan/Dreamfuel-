export function stopFuelSpeech() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore speech synthesis errors on unsupported browsers
  }
}

export function speakFuelReply(
  text: string,
  options: { enabled?: boolean } = { enabled: true }
) {
  if (!options.enabled) return;
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

  const cleanText = text
    .replace(/[*_`#>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleanText) return;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.startsWith("en") && v.localService) ||
      voices.find((v) => v.lang.startsWith("en"));
    if (preferred) {
      utterance.voice = preferred;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis errors
  }
}
