"use client";

import { useEffect, useRef, useState } from "react";

export default function FuelWelcome() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!started || finished) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let animId = 0;
    let active = true;

    function renderFrame() {
      if (!active || !video || !canvas || !ctx) return;

      if (!video.paused && !video.ended && video.videoWidth > 0) {
        if (canvas.width !== video.videoWidth) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = frame.data;

        // Remove neutral white/near-white background pixels; keep Fuel solid
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          const minC = Math.min(r, g, b);
          const maxC = Math.max(r, g, b);
          const sat = maxC - minC;

          if (minC > 205 && sat < 40) {
            const fade = Math.min(1, (minC - 205) / 35);
            data[i + 3] = Math.round((1 - fade) * 255);
          }
        }

        ctx.putImageData(frame, 0, 0);
      }

      if (!video.ended) {
        animId = requestAnimationFrame(renderFrame);
      }
    }

    animId = requestAnimationFrame(renderFrame);

    return () => {
      active = false;
      cancelAnimationFrame(animId);
    };
  }, [started, finished]);

  function handleMeetFuel() {
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.muted = false;
      video.volume = 1;
      video.play().catch(() => {});
    }
    setStarted(true);
  }

  if (finished) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center pt-28">
      <video
        ref={videoRef}
        src="/fuel-intro.mp4"
        playsInline
        preload="auto"
        onEnded={() => setFinished(true)}
        className="hidden"
      />

      {!started ? (
        <button
          type="button"
          onClick={handleMeetFuel}
          className="pointer-events-auto flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#590907] bg-[#FFFDF5] px-5 py-2.5 text-sm font-extrabold text-[#590907] shadow-xl transition hover:scale-105 hover:bg-[#590907] hover:text-[#FFFDF5]"
        >
          <img
            src="/fuel.png"
            alt="Fuel"
            className="h-7 w-7 rounded-full border border-[#590907]/30 object-cover"
          />
          <span>✨ Meet Fuel</span>
        </button>
      ) : (
        <canvas
          ref={canvasRef}
          className="h-auto w-[min(85vw,520px)] object-contain"
        />
      )}
    </div>
  );
}
