"use client";

import { useEffect, useRef, useState } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  hue: number;
  kind: "ember" | "sparkle" | "ring" | "ribbon";
};

export default function FuelMagicIntro() {
  const [visible, setVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);
  const [progress, setProgress] = useState(0);
  const [voiceStarted, setVoiceStarted] = useState(false);
  const [subtitleStep, setSubtitleStep] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spokenRef = useRef(false);

  const SUBTITLES = [
    "✨ Hello, welcome...",
    "🔥 I am Fuel, your guide.",
    "☄️ Let's build your inner sparks together!",
  ];

  // Crystal-clear welcome voice + magical fairytale celesta chord
  function playWelcomeVoiceAndChime() {
    if (spokenRef.current) return;
    spokenRef.current = true;
    setVoiceStarted(true);

    // 1. Fairytale harp/celesta shimmer chord (Web Audio API)
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093.0];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.09);
        gain.gain.setValueAtTime(0.0001, ctx.currentTime + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + idx * 0.09 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.09 + 1.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.09);
        osc.stop(ctx.currentTime + idx * 0.09 + 1.35);
      });
    } catch {}

    // 2. Clear, warm expressive voiceover
    try {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const speakNow = () => {
          const utterance = new SpeechSynthesisUtterance(
            "Hello, welcome! I am Fuel, your guide. Let's build your inner sparks together!"
          );
          const voices = window.speechSynthesis.getVoices();
          const preferred =
            voices.find((v) =>
              /Google UK English Female|Microsoft Aria|Microsoft Jenny|Samantha|Zira/i.test(v.name)
            ) || voices.find((v) => v.lang.startsWith("en"));
          if (preferred) utterance.voice = preferred;
          utterance.rate = 0.94;
          utterance.pitch = 1.12;
          utterance.volume = 1;
          window.speechSynthesis.speak(utterance);
        };

        if (window.speechSynthesis.getVoices().length === 0) {
          window.speechSynthesis.onvoiceschanged = speakNow;
        } else {
          speakNow();
        }
      }
    } catch {}
  }

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => playWelcomeVoiceAndChime(), 180);
    const unlock = () => playWelcomeVoiceAndChime();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });

    return () => {
      clearTimeout(t);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [visible]);

  // 10-second timeline
  useEffect(() => {
    if (!visible) return;
    const duration = 10000;
    const start = performance.now();

    const interval = setInterval(() => {
      const elapsed = performance.now() - start;
      setProgress(Math.min(100, (elapsed / duration) * 100));

      if (elapsed < 2900) setSubtitleStep(0);
      else if (elapsed < 6100) setSubtitleStep(1);
      else setSubtitleStep(2);

      if (elapsed >= duration - 800) setFadingOut(true);
      if (elapsed >= duration) {
        clearInterval(interval);
        setVisible(false);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [visible]);

  // 60fps Tadakta-Bharakta Realistic Living Fire & Magical Comet Trail Canvas
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: Particle[] = [];
    const trailHistory: { x: number; y: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const startTime = performance.now();

    // Multi-layered realistic dancing flame character with 3D volumetric glow & soulful eyes
    function drawLivingFlame(
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      time: number,
      scale: number,
      vx: number,
      vy: number
    ) {
      c.save();
      c.translate(x, y);
      c.rotate(Math.max(-0.34, Math.min(0.34, vx * 0.032)));
      c.scale(scale, scale);

      // 1. Massive atmospheric firelight bloom
      const aura = c.createRadialGradient(0, -15, 8, 0, -15, 210);
      aura.addColorStop(0, "rgba(255, 230, 120, 0.72)");
      aura.addColorStop(0.35, "rgba(255, 115, 25, 0.36)");
      aura.addColorStop(0.7, "rgba(180, 25, 10, 0.14)");
      aura.addColorStop(1, "rgba(89, 9, 7, 0)");
      c.fillStyle = aura;
      c.beginPath();
      c.arc(0, -15, 210, 0, Math.PI * 2);
      c.fill();

      // Organic multi-tongue fire silhouette generator
      const traceFlameLayer = (
        width: number,
        height: number,
        speed: number,
        phase: number
      ) => {
        const w1 = Math.sin(time * speed + phase) * 16;
        const w2 = Math.cos(time * (speed * 1.35) + phase) * 20;
        const lickR = Math.sin(time * (speed * 1.6) + phase * 2) * 14;
        const lickL = Math.cos(time * (speed * 1.5) + phase * 1.5) * 14;
        const tipX = Math.sin(time * (speed * 0.95) + phase) * 28 - vx * 1.1;

        c.beginPath();
        c.moveTo(0, height * 0.44);
        // Right rounded belly
        c.bezierCurveTo(
          width * 1.05,
          height * 0.44,
          width * 1.15 + w1,
          -height * 0.08,
          width * 0.55 + w2,
          -height * 0.52
        );
        // Right dancing fire tongue
        c.quadraticCurveTo(
          width * 0.78 + lickR,
          -height * 0.72,
          width * 0.32 + w1 * 0.5,
          -height * 0.68
        );
        // Main blazing crown tip
        c.quadraticCurveTo(
          width * 0.25 + w2 * 0.4,
          -height * 0.92,
          tipX,
          -height * 1.18
        );
        // Left crown curve
        c.quadraticCurveTo(
          -width * 0.25 - w1 * 0.4,
          -height * 0.9,
          -width * 0.32 - w2 * 0.5,
          -height * 0.66
        );
        // Left dancing fire tongue
        c.quadraticCurveTo(
          -width * 0.76 - lickL,
          -height * 0.7,
          -width * 0.55 - w1,
          -height * 0.5
        );
        // Left rounded belly
        c.bezierCurveTo(
          -width * 1.15 - w2,
          -height * 0.08,
          -width * 1.05,
          height * 0.44,
          0,
          height * 0.44
        );
        c.closePath();
      };

      // 2. Outer Crimson-Scarlet Blazing Aura Layer
      const outerGrad = c.createLinearGradient(0, 72, 0, -165);
      outerGrad.addColorStop(0, "#C8190B");
      outerGrad.addColorStop(0.45, "#FF4E08");
      outerGrad.addColorStop(1, "#FFB71B");
      c.fillStyle = outerGrad;
      c.shadowColor = "rgba(255, 115, 15, 0.95)";
      c.shadowBlur = 40;
      traceFlameLayer(82, 146, 8.2, 0);
      c.fill();

      // 3. Mid Fiery Tangerine-Gold Layer
      const midGrad = c.createLinearGradient(0, 56, 0, -125);
      midGrad.addColorStop(0, "#FF6200");
      midGrad.addColorStop(0.5, "#FFC82C");
      midGrad.addColorStop(1, "#FFF685");
      c.fillStyle = midGrad;
      c.shadowBlur = 22;
      traceFlameLayer(60, 112, 10.1, 1.8);
      c.fill();

      // 4. Inner White-Hot Radiant Core
      const coreGrad = c.createLinearGradient(0, 44, 0, -76);
      coreGrad.addColorStop(0, "#FFE97D");
      coreGrad.addColorStop(0.65, "#FFFDF0");
      coreGrad.addColorStop(1, "#FFFFFF");
      c.fillStyle = coreGrad;
      c.shadowBlur = 14;
      traceFlameLayer(38, 72, 12.0, 3.3);
      c.fill();

      c.shadowBlur = 0;

      // 5. Soulful, Emotional Disney/Pixar-Style Eyes & Joyful Expression
      const blink = Math.sin(time * 2.2) > 0.985 ? 0.14 : 1;
      const eyeOffsetX = Math.max(-5, Math.min(5, vx * 0.55));
      const eyeOffsetY = Math.max(-3, Math.min(3, vy * 0.35));

      [-17, 17].forEach((ex) => {
        c.save();
        c.translate(ex + eyeOffsetX, 11 + eyeOffsetY);
        c.scale(1, blink);

        // Deep warm espresso-burgundy iris
        c.fillStyle = "#3B0504";
        c.beginPath();
        c.ellipse(0, 0, 7.2, 9.2, 0, 0, Math.PI * 2);
        c.fill();

        // Warm amber bottom reflection inside eye
        c.fillStyle = "rgba(255, 165, 45, 0.55)";
        c.beginPath();
        c.ellipse(0, 3.2, 4.2, 2.6, 0, 0, Math.PI * 2);
        c.fill();

        // Twin sparkling catchlights
        c.fillStyle = "#FFFFFF";
        c.beginPath();
        c.arc(-2.3, -3.2, 2.8, 0, Math.PI * 2);
        c.arc(2.4, 2.2, 1.35, 0, Math.PI * 2);
        c.fill();
        c.restore();
      });

      // Soft glowing cheeks
      c.fillStyle = "rgba(255, 75, 55, 0.48)";
      c.beginPath();
      c.ellipse(-27 + eyeOffsetX, 21 + eyeOffsetY, 6.5, 3.8, 0, 0, Math.PI * 2);
      c.ellipse(27 + eyeOffsetX, 21 + eyeOffsetY, 6.5, 3.8, 0, 0, Math.PI * 2);
      c.fill();

      // Warm, heartfelt smile
      c.strokeStyle = "#4A0604";
      c.lineWidth = 3;
      c.lineCap = "round";
      c.beginPath();
      c.arc(eyeOffsetX, 21 + eyeOffsetY, 9.2, 0.14 * Math.PI, 0.86 * Math.PI);
      c.stroke();

      c.restore();
    }

    const render = (now: number) => {
      const t = (now - startTime) / 1000;
      const w = canvas.width;
      const h = canvas.height;

      // Velvet Deep Burgundy (#590907) fade so glowing trails stay luminous
      ctx.fillStyle = "rgba(52, 4, 4, 0.22)";
      ctx.fillRect(0, 0, w, h);

      // Sweeping fairytale flight path across the entire screen, settling center-stage at t > 7.3s
      const cx = w * 0.5;
      const cy = h * 0.44;
      const rx = Math.min(w * 0.39, 520);
      const ry = Math.min(h * 0.28, 240);

      const settle = t > 7.3 ? Math.min(1, (t - 7.3) / 2.1) : 0;
      const ease = 1 - Math.pow(1 - settle, 3);

      const prevX = cx + Math.sin((t - 0.016) * 1.5) * rx * (1 - ease);
      const prevY = cy + Math.sin((t - 0.016) * 3.0) * ry * 0.68 * (1 - ease);
      const targetX = cx + Math.sin(t * 1.5) * rx * (1 - ease);
      const targetY = cy + Math.sin(t * 3.0) * ry * 0.68 * (1 - ease) - ease * 14;
      const vx = targetX - prevX;
      const vy = targetY - prevY;

      // Record comet ribbon path
      trailHistory.push({ x: targetX, y: targetY });
      if (trailHistory.length > 26) trailHistory.shift();

      ctx.globalCompositeOperation = "lighter";

      // Draw luminous golden-fire comet ribbon behind Fuel
      if (trailHistory.length > 2) {
        for (let i = 1; i < trailHistory.length; i++) {
          const ratio = i / trailHistory.length;
          ctx.beginPath();
          ctx.moveTo(trailHistory[i - 1].x, trailHistory[i - 1].y);
          ctx.lineTo(trailHistory[i].x, trailHistory[i].y);
          ctx.strokeStyle = `hsla(${28 + ratio * 24}, 100%, ${55 + ratio * 30}%, ${ratio * 0.55})`;
          ctx.lineWidth = ratio * 22;
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }

      // Spawn rich magical embers & 4-point fairytale stars
      for (let i = 0; i < 10; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.8 + Math.random() * 3.2;
        particles.push({
          x: targetX + (Math.random() - 0.5) * 64,
          y: targetY + (Math.random() - 0.5) * 64,
          vx: Math.cos(angle) * speed - vx * 0.38,
          vy: Math.sin(angle) * speed - 1.2,
          size: 2.5 + Math.random() * 7,
          alpha: 1,
          decay: 0.01 + Math.random() * 0.014,
          hue: 18 + Math.random() * 38,
          kind: Math.random() > 0.26 ? "ember" : "sparkle",
        });
      }

      // Periodic shockwave burst rings
      if (Math.random() < 0.09) {
        particles.push({
          x: targetX,
          y: targetY,
          vx: 0,
          vy: 0,
          size: 26,
          alpha: 0.85,
          decay: 0.016,
          hue: 42,
          kind: "ring",
        });
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        if (p.kind === "ring") {
          p.size += 4.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.strokeStyle = `hsla(${p.hue}, 100%, 72%, ${p.alpha * 0.6})`;
          ctx.lineWidth = 2.6;
          ctx.stroke();
        } else if (p.kind === "sparkle") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(t * 2.5 + i);
          ctx.fillStyle = `hsla(50, 100%, 88%, ${p.alpha})`;
          ctx.beginPath();
          const s = p.size * 1.85;
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.25, -s * 0.25);
          ctx.lineTo(s, 0);
          ctx.lineTo(s * 0.25, s * 0.25);
          ctx.lineTo(0, s);
          ctx.lineTo(-s * 0.25, s * 0.25);
          ctx.lineTo(-s, 0);
          ctx.lineTo(-s * 0.25, -s * 0.25);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.6);
          grad.addColorStop(0, `hsla(54, 100%, 92%, ${p.alpha})`);
          grad.addColorStop(0.42, `hsla(${p.hue}, 100%, 58%, ${p.alpha * 0.88})`);
          grad.addColorStop(1, `hsla(12, 100%, 40%, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalCompositeOperation = "source-over";

      // Draw large living Fuel flame on top
      const scale = (w < 640 ? 1.15 : 1.52) + ease * 0.22;
      drawLivingFlame(ctx, targetX, targetY, t, scale, vx, vy);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [visible]);

  function dismissIntro() {
    try {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    } catch {}
    setFadingOut(true);
    setTimeout(() => setVisible(false), 450);
  }

  if (!visible) return null;

  return (
    <div
      onClick={playWelcomeVoiceAndChime}
      className={`fixed inset-0 z-[100] overflow-hidden bg-gradient-to-br from-[#3A0504] via-[#590907] to-[#240202] transition-opacity duration-700 select-none ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full pointer-events-none" />

      {/* Bottom Cinematic Welcome Captions & Controls */}
      <div className="absolute inset-x-0 bottom-8 z-20 mx-auto flex max-w-2xl flex-col items-center px-4 text-center">
        <span className="rounded-full border border-[#E8D2B5]/55 bg-[#3A0504]/65 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-[#E8D2B5] backdrop-blur-md">
          Dreamfuel · Passion-to-Venture Studio
        </span>

        <h2
          key={subtitleStep}
          className="mt-3 font-serif text-2xl font-extrabold tracking-wide text-[#FAF6F0] drop-shadow-[0_2px_20px_rgba(255,175,40,0.85)] transition-all duration-500 sm:text-4xl"
        >
          {SUBTITLES[subtitleStep]}
        </h2>

        {/* 10-second progress bar */}
        <div className="mt-5 h-1.5 w-64 overflow-hidden rounded-full bg-[#E8D2B5]/20 sm:w-80">
          <div
            style={{ width: `${progress}%` }}
            className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-[#E8D2B5] transition-all duration-75"
          />
        </div>

        <div className="mt-4 flex items-center gap-3">
          {!voiceStarted && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playWelcomeVoiceAndChime();
              }}
              className="rounded-full bg-[#E8D2B5] px-4 py-1.5 text-xs font-extrabold text-[#590907] shadow-lg transition hover:bg-[#FAF6F0]"
            >
              🔊 Tap for Welcome Voice
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dismissIntro();
            }}
            className="rounded-full border border-[#E8D2B5]/55 bg-[#3A0504]/65 px-4 py-1.5 text-xs font-bold text-[#FAF6F0] backdrop-blur-md transition hover:bg-white/15"
          >
            Enter Studio →
          </button>
        </div>
      </div>
    </div>
  );
}