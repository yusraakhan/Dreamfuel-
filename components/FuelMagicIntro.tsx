"use client";

import { useEffect, useRef, useState } from "react";

type TinySpark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
};

export default function FuelMagicIntro() {
  const [visible, setVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);
  const [voiceStarted, setVoiceStarted] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mascotRef = useRef<HTMLDivElement | null>(null);
  const spokenRef = useRef(false);

  function speakWelcome() {
    if (spokenRef.current) return;
    spokenRef.current = true;
    setVoiceStarted(true);

    try {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const say = () => {
          const msg = new SpeechSynthesisUtterance(
            "Hello, welcome! I am Fuel, your guide. Let's build your inner sparks together!"
          );
          const voices = window.speechSynthesis.getVoices();
          const niceVoice =
            voices.find((v) =>
              /Google UK English Female|Microsoft Aria|Microsoft Jenny|Samantha|Zira/i.test(v.name)
            ) || voices.find((v) => v.lang.startsWith("en"));
          if (niceVoice) msg.voice = niceVoice;
          msg.rate = 0.96;
          msg.pitch = 1.12;
          msg.volume = 1;
          window.speechSynthesis.speak(msg);
        };

        if (window.speechSynthesis.getVoices().length === 0) {
          window.speechSynthesis.onvoiceschanged = say;
        } else {
          say();
        }
      }
    } catch {}
  }

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => speakWelcome(), 200);
    const onInteract = () => speakWelcome();
    window.addEventListener("pointerdown", onInteract, { once: true });
    window.addEventListener("keydown", onInteract, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const totalMs = 9500;
    const start = performance.now();

    const id = setInterval(() => {
      const elapsed = performance.now() - start;
      if (elapsed >= totalMs - 700) setFadingOut(true);
      if (elapsed >= totalMs) {
        clearInterval(id);
        setVisible(false);
      }
    }, 50);

    return () => clearInterval(id);
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number;
    const sparks: TinySpark[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const t0 = performance.now();

    const loop = (now: number) => {
      const t = (now - t0) / 1000;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Gentle roaming motion across screen (not giant, not aggressive)
      const x = w * 0.5 + Math.sin(t * 1.15) * Math.min(w * 0.24, 240);
      const y = h * 0.42 + Math.cos(t * 2.1) * 55;

      if (mascotRef.current) {
        const tilt = Math.cos(t * 1.15) * 8;
        mascotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
      }

      // Soft, delicate golden sparks left behind
      for (let i = 0; i < 2; i++) {
        sparks.push({
          x: x + (Math.random() - 0.5) * 44,
          y: y + 18 + (Math.random() - 0.5) * 28,
          vx: (Math.random() - 0.5) * 1.1,
          vy: -0.6 - Math.random() * 1.2,
          size: 1.5 + Math.random() * 2.5,
          alpha: 0.9,
          decay: 0.018 + Math.random() * 0.015,
        });
      }

      ctx.globalCompositeOperation = "lighter";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;
        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(255, 215, 110, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [visible]);

  function closeIntro() {
    try {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    } catch {}
    setFadingOut(true);
    setTimeout(() => setVisible(false), 350);
  }

  if (!visible) return null;

  return (
    <div
      onClick={speakWelcome}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-end bg-[#590907]/78 backdrop-blur-[2px] pb-10 transition-opacity duration-500 select-none ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* Cute Medium-Sized Fuel GIF Guide */}
      <div
        ref={mascotRef}
        style={{
          left: 0,
          top: 0,
          transform: "translate3d(50vw, 42vh, 0) translate(-50%, -50%)",
        }}
        className="pointer-events-none absolute z-10 h-36 w-36 sm:h-44 sm:w-44"
      >
        <div
          style={{
            WebkitMaskImage:
              "radial-gradient(circle at 50% 48%, rgba(0,0,0,1) 48%, rgba(0,0,0,0) 72%)",
            maskImage:
              "radial-gradient(circle at 50% 48%, rgba(0,0,0,1) 48%, rgba(0,0,0,0) 72%)",
          }}
          className="h-full w-full overflow-hidden rounded-full"
        >
          <img
            src="/fuel.gif"
            alt="Fuel Guide"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Simple Welcome Line & Skip Button */}
      <div className="relative z-20 flex flex-col items-center px-4 text-center">
        <p className="font-serif text-lg font-bold text-[#FAF6F0] sm:text-2xl">
          ✨ Hello, welcome! I am Fuel, your guide. Let&apos;s build your inner sparks together!
        </p>

        <div className="mt-3 flex items-center gap-2.5">
          {!voiceStarted && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                speakWelcome();
              }}
              className="rounded-full bg-[#E8D2B5] px-3.5 py-1 text-xs font-extrabold text-[#590907]"
            >
              🔊 Play Voice
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeIntro();
            }}
            className="rounded-full border border-[#E8D2B5]/50 bg-[#3A0504]/70 px-3.5 py-1 text-xs font-semibold text-[#FAF6F0]"
          >
            Skip →
          </button>
        </div>
      </div>
    </div>
  );
}