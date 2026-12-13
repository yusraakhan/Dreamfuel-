"use client";

import { useState } from "react";

export function useVoice(onResult: (transcript: string) => void) {
  const [listening, setListening] = useState(false);

  const supported =
    typeof window !== "undefined" &&
    Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);

  function start(lang = "en-IN") {
    if (!supported) {
      alert("Voice input works in Google Chrome or Microsoft Edge.");
      return;
    }

    const SpeechRec =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRec();
    recognition.lang = lang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognition.onresult = (event: any) => {
      const text = event?.results?.[0]?.[0]?.transcript;
      if (text) onResult(text);
    };

    recognition.start();
  }

  return { start, listening, supported };
}