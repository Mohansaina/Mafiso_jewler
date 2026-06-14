"use client";

import { useEffect, useState, useRef } from "react";

export default function OpeningSequence() {
  const [isFinished, setIsFinished] = useState(false);
  const [step, setStep] = useState(0); // 0: Init, 1: TIME., 2: TIME. ACQUIRED., 3: Subtitle & Transition
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Prevent scroll during introduction
    document.body.style.overflow = "hidden";

    // Text animations timing
    const t1 = setTimeout(() => setStep(1), 800);
    const t2 = setTimeout(() => setStep(2), 2000);
    const t3 = setTimeout(() => setStep(3), 3200);
    const t4 = setTimeout(() => {
      setIsFinished(true);
      document.body.style.overflow = "unset";
    }, 4800);

    // Canvas Background Particle Gear System
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Gear structure
    let angle = 0;
    let zoom = 1.0;

    const drawGearsAndReflections = () => {
      if (!ctx || !canvas) return;
      ctx.fillStyle = "rgba(5, 5, 5, 0.08)"; // Leave trace for motion blur
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.35 * zoom;

      // Slow camera zoom-in
      zoom += 0.0003;
      angle += 0.0015; // Slow rotation

      // 1. Draw central watch mechanical wheel (dashed ring)
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(197, 160, 89, 0.04)";
      ctx.lineWidth = 15;
      ctx.stroke();

      // 2. Draw Gear teeth
      const teethCount = 40;
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angle);
      
      for (let i = 0; i < teethCount; i++) {
        ctx.rotate((Math.PI * 2) / teethCount);
        ctx.fillStyle = "rgba(197, 160, 89, 0.08)";
        // Draw trapezoid tooth
        ctx.fillRect(-8, -radius - 12, 16, 20);
        // Draw glowing golden inner lines
        ctx.strokeStyle = "rgba(197, 160, 89, 0.15)";
        ctx.lineWidth = 0.5;
        ctx.strokeRect(-8, -radius - 12, 16, 20);
      }

      // 3. Draw internal mechanics / spokes
      ctx.beginPath();
      ctx.arc(0, 0, radius - 20, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(197, 160, 89, 0.06)";
      ctx.lineWidth = 2;
      ctx.stroke();

      for (let j = 0; j < 8; j++) {
        ctx.rotate(Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -radius + 20);
        ctx.strokeStyle = "rgba(197, 160, 89, 0.05)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();

      // 4. Draw diamond reflections (random floating gold/white star flares)
      const flaresCount = 20;
      for (let f = 0; f < flaresCount; f++) {
        const x = centerX + Math.sin(angle * 2 + f) * (radius * 0.7);
        const y = centerY + Math.cos(angle * 1.5 + f) * (radius * 0.7);
        const flareSize = Math.max(1, Math.sin(angle * 3 + f) * 4);

        ctx.fillStyle = f % 2 === 0 ? "rgba(255, 255, 255, 0.25)" : "rgba(197, 160, 89, 0.3)";
        
        // Star Flare drawing
        ctx.beginPath();
        ctx.moveTo(x - flareSize * 3, y);
        ctx.quadraticCurveTo(x, y, x, y - flareSize * 3);
        ctx.quadraticCurveTo(x, y, x + flareSize * 3, y);
        ctx.quadraticCurveTo(x, y, x, y + flareSize * 3);
        ctx.quadraticCurveTo(x, y, x - flareSize * 3, y);
        ctx.fill();
      }

      // 5. Ambient dust particles (mechanical oils / vault environment)
      for (let p = 0; p < 30; p++) {
        const time = angle * 0.1;
        const px = (Math.sin(p * 9 + time) * 0.5 + 0.5) * width;
        const py = (Math.cos(p * 13 + time) * 0.5 + 0.5) * height;
        ctx.fillStyle = "rgba(197, 160, 89, 0.1)";
        ctx.beginPath();
        ctx.arc(px, py, 1, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(drawGearsAndReflections);
    };

    drawGearsAndReflections();

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (isFinished) return null;

  return (
    <div className={`opening-sequence-overlay ${step === 3 ? "fade-out-sequence" : ""}`}>
      {/* Canvas Graphics */}
      <canvas ref={canvasRef} className="opening-canvas" />

      {/* Cinematic Vignette Overlay */}
      <div className="vignette" />

      {/* Cinematic Text Reveal */}
      <div className="opening-content">
        <h1 className="opening-headline">
          <span className={`word-part ${step >= 1 ? "word-visible" : ""}`}>TIME.</span>
          <span className={`word-part gold-text ${step >= 2 ? "word-visible" : ""}`}> ACQUIRED.</span>
        </h1>
        <p className={`opening-subheadline ${step >= 3 ? "sub-visible" : ""}`}>
          Luxury Watches, Fine Jewelz & Private Sourcing
        </p>
      </div>

      <style jsx>{`
        .opening-sequence-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: #050505;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 1.2s cubic-bezier(0.76, 0, 0.24, 1), transform 1.2s cubic-bezier(0.76, 0, 0.24, 1);
        }

        .fade-out-sequence {
          opacity: 0;
          transform: translateY(-50px) scale(1.02);
          pointer-events: none;
        }

        .opening-canvas {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .vignette {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, transparent 20%, rgba(5,5,5,0.95) 90%);
          pointer-events: none;
        }

        .opening-content {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 20px;
          padding: 0 20px;
        }

        .opening-headline {
          font-family: var(--font-display);
          font-size: 4rem;
          letter-spacing: 0.2em;
          line-height: 1.2;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .opening-headline {
            font-size: 2.2rem;
            letter-spacing: 0.1em;
          }
        }

        .word-part {
          opacity: 0;
          transform: translateY(20px);
          filter: blur(8px);
          display: inline-block;
          transition: opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), filter 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .word-visible {
          opacity: 1;
          transform: translateY(0);
          filter: blur(0);
        }

        .opening-subheadline {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 300;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: var(--text-muted);
          opacity: 0;
          transform: translateY(15px);
          transition: opacity 1.5s cubic-bezier(0.16, 1, 0.3, 1), transform 1.5s cubic-bezier(0.16, 1, 0.3, 1);
          margin-top: 10px;
        }

        .sub-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
}
