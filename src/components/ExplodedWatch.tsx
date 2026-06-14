"use client";

import { useEffect, useRef, useState } from "react";
import { ShieldAlert, Award, FileCheck, CheckCircle2 } from "lucide-react";

interface ExplodedLayer {
  id: string;
  name: string;
  subtitle: string;
  desc: string;
  offsetY: number; // base Y position offset
  detail: string;
  icon: string;
}

export default function ExplodedWatch() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how far through the viewport the section is
      const start = rect.top - windowHeight;
      const totalRange = rect.height + windowHeight;
      
      if (rect.top <= windowHeight && rect.bottom >= 0) {
        const progress = Math.min(Math.max((windowHeight - rect.top) / rect.height, 0), 1);
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Init
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Multiplier for depth separation based on scroll progress
  const separation = scrollProgress * 150; // Max depth separation in px

  const layers: ExplodedLayer[] = [
    {
      id: "crystal",
      name: "Sapphire Crystal Bezel",
      subtitle: "Optical & Coating Verification",
      desc: "Spectroscopic analysis of the anti-reflective crystal coating and examination of laser-etched micro-monograms at 6 o'clock.",
      offsetY: -160,
      detail: "Hardness rating: 9 Mohs",
      icon: "⎊"
    },
    {
      id: "hands",
      name: "Dial & Luminova Hands",
      subtitle: "Symmetry & Alignment Inspection",
      desc: "High-resolution micro-photography confirms font geometry, metal stamps, indices spacing, and chemical consistency of the luminescent compound.",
      offsetY: -80,
      detail: "Spec: Spectrometer checked",
      icon: "◉"
    },
    {
      id: "case",
      name: "Monobloc Mid-Case & Crown",
      subtitle: "Metal Integrity & Engravings",
      desc: "Density scanning and X-Ray fluorescence verify the atomic composition of the 950 Platinum or 18k Gold case. Serial engraving alignment verified against brand records.",
      offsetY: 0,
      detail: "Composition: 18k Solid / 950 Pt",
      icon: "⬡"
    },
    {
      id: "movement",
      name: "Calibre Mechanical Core",
      subtitle: "Timing & Component Authenticity",
      desc: "Checking balance wheel frequency, escapement alignment, and checking every gear for signs of non-original modification. Timing calibrated on a Witschi Chronoscope.",
      offsetY: 80,
      detail: "Variance: -1/+2 sec/day",
      icon: "⚙"
    },
    {
      id: "caseback",
      name: "Hermetic Caseback & Seals",
      subtitle: "Water Resistance & Stamps",
      desc: "Examination of caseback threads, original gaskets replacement, followed by dual-stage dry/wet vacuum pressure testing up to 10 ATM.",
      offsetY: 160,
      detail: "Pressure testing: 100m Certified",
      icon: "⊛"
    }
  ];

  return (
    <section id="auth-process" className="exploded-section" ref={containerRef}>
      <div className="exploded-container">
        
        {/* Storytelling Text Header */}
        <div className="exploded-header">
          <span className="section-label">PROVENANCE & SECURITY</span>
          <h2 className="section-title">THE PATH OF AUTHENTICITY</h2>
          <div className="section-divider"></div>
          <p className="section-desc">
            Trust is the ultimate luxury. Every timepiece acquired by Mafioso Jewelz undergoes a rigorous 5-stage microscopic verification procedure inside our London vault.
          </p>
        </div>

        {/* 3D Exploded Visualizer */}
        <div className="visualizer-row">
          
          {/* Schematic Diagram (Left) */}
          <div className="schematic-view">
            <div className="perspective-viewport">
              {/* Layer Stack */}
              <div className="layers-stack">
                {layers.map((layer, idx) => {
                  // Separating along Z axis based on separation value
                  const zTranslate = (idx - 2) * separation;
                  const opacity = 0.85 + (1 - Math.abs(idx - 2) * 0.2);

                  return (
                    <div
                      key={layer.id}
                      className="exploded-layer-mesh"
                      style={{
                        transform: `translateZ(${zTranslate}px) translateY(${layer.offsetY}px) rotateX(-20deg) rotateY(15deg)`,
                        opacity: opacity,
                        zIndex: 10 - idx
                      }}
                    >
                      {/* Procedural SVG Component Wireframe */}
                      <svg viewBox="0 0 200 200" className="layer-svg">
                        <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(197, 160, 89, 0.2)" strokeWidth="1" />
                        <circle cx="100" cy="100" r="80" fill="none" stroke="var(--accent-gold)" strokeWidth="0.5" strokeDasharray="3 3" />
                        
                        {/* Custom visual detailing per layer */}
                        {layer.id === "crystal" && (
                          <>
                            <circle cx="100" cy="100" r="70" fill="rgba(255, 255, 255, 0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
                            <path d="M 60 70 Q 100 50 140 70" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
                          </>
                        )}
                        {layer.id === "hands" && (
                          <>
                            <line x1="100" y1="100" x2="100" y2="40" stroke="var(--accent-gold)" strokeWidth="1.5" />
                            <line x1="100" y1="100" x2="140" y2="100" stroke="var(--accent-gold)" strokeWidth="2" />
                            <line x1="100" y1="100" x2="65" y2="135" stroke="#ffffff" strokeWidth="0.5" />
                          </>
                        )}
                        {layer.id === "case" && (
                          <>
                            <rect x="35" y="90" width="130" height="20" fill="none" stroke="var(--accent-gold)" strokeWidth="1" />
                            {/* Lugs */}
                            <path d="M 40 90 L 30 70 M 160 90 L 170 70" stroke="var(--accent-gold)" strokeWidth="1.2" />
                            <path d="M 40 110 L 30 130 M 160 110 L 170 130" stroke="var(--accent-gold)" strokeWidth="1.2" />
                            <circle cx="178" cy="100" r="10" fill="none" stroke="var(--accent-gold)" strokeWidth="1" />
                          </>
                        )}
                        {layer.id === "movement" && (
                          <>
                            {/* Gears wireframe */}
                            <circle cx="85" cy="85" r="25" fill="none" stroke="var(--accent-gold)" strokeWidth="0.8" />
                            <circle cx="120" cy="110" r="35" fill="none" stroke="var(--accent-gold)" strokeWidth="0.8" />
                            <circle cx="120" cy="110" r="15" fill="none" stroke="var(--accent-gold)" strokeWidth="0.5" />
                            <line x1="85" y1="85" x2="120" y2="110" stroke="var(--accent-gold)" strokeWidth="0.5" />
                          </>
                        )}
                        {layer.id === "caseback" && (
                          <>
                            <circle cx="100" cy="100" r="75" fill="none" stroke="rgba(197, 160, 89, 0.4)" strokeWidth="1.5" />
                            <text x="100" y="105" fontSize="8" fill="var(--accent-gold)" textAnchor="middle" letterSpacing="2">MAFIOSO SECURE</text>
                          </>
                        )}
                      </svg>
                      
                      <div className="layer-tag">
                        <span className="layer-icon">{layer.icon}</span>
                        <span>{layer.name}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Detailed Annotation Timeline (Right) */}
          <div className="annotations-column">
            {layers.map((layer, idx) => {
              // Calculate focus opacity based on scroll
              // Each layer gets focus at a certain scroll band
              const centerVal = idx / (layers.length - 1);
              const distance = Math.abs(scrollProgress - centerVal);
              const isActive = distance < 0.18;

              return (
                <div key={layer.id} className={`annotation-card ${isActive ? "active-annotation" : ""}`}>
                  <div className="annotation-number-badge">0{idx + 1}</div>
                  <div className="annotation-body">
                    <h4>{layer.name}</h4>
                    <span className="annotation-subtitle">{layer.subtitle}</span>
                    <p className="annotation-desc">{layer.desc}</p>
                    <span className="annotation-spec-tag">{layer.detail}</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      <style jsx>{`
        .exploded-section {
          padding: 120px 8%;
          background-color: var(--bg-matte-black);
          position: relative;
          min-height: 100vh;
        }

        @media (max-width: 768px) {
          .exploded-section {
            padding: 80px 20px;
          }
        }

        .exploded-container {
          max-width: 1600px;
          margin: 0 auto;
        }

        .exploded-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 20px;
          margin-bottom: 80px;
        }

        .section-label {
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          color: var(--accent-gold);
          font-weight: 600;
        }

        .section-title {
          font-size: 2.5rem;
          letter-spacing: 0.15em;
        }

        .section-divider {
          width: 80px;
          height: 1px;
          background-color: var(--accent-gold-dim);
        }

        .section-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          max-width: 600px;
          line-height: 1.8;
        }

        /* Visualizer Row */
        .visualizer-row {
          display: flex;
          gap: 80px;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 992px) {
          .visualizer-row {
            flex-direction: column;
            gap: 60px;
          }
        }

        /* 3D Perspective viewport */
        .schematic-view {
          width: 50%;
          height: 600px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        @media (max-width: 992px) {
          .schematic-view {
            width: 100%;
            height: 400px;
          }
        }

        .perspective-viewport {
          perspective: 1200px;
          transform-style: preserve-3d;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .layers-stack {
          transform-style: preserve-3d;
          position: relative;
          width: 300px;
          height: 300px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .exploded-layer-mesh {
          position: absolute;
          transform-style: preserve-3d;
          width: 250px;
          height: 250px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease-out, opacity 0.3s ease;
        }

        .layer-svg {
          width: 100%;
          height: 100%;
          filter: drop-shadow(0 0 10px rgba(197, 160, 89, 0.05));
        }

        .layer-tag {
          position: absolute;
          left: -80px;
          bottom: 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          background-color: rgba(5,5,5,0.8);
          border: 1px solid var(--accent-gold-dim);
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-platinum);
          transform: translateZ(10px);
        }

        .layer-icon {
          color: var(--accent-gold);
          font-size: 0.8rem;
        }

        /* Annotations Column */
        .annotations-column {
          width: 50%;
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        @media (max-width: 992px) {
          .annotations-column {
            width: 100%;
          }
        }

        .annotation-card {
          display: flex;
          gap: 25px;
          padding: 25px;
          border: 1px solid transparent;
          border-radius: 4px;
          background-color: transparent;
          opacity: 0.25;
          transform: translateX(10px);
          transition: opacity 0.5s ease, transform 0.5s ease, border-color 0.5s ease, background-color 0.5s ease;
        }

        .active-annotation {
          opacity: 1;
          transform: translateX(0);
          border-color: rgba(197, 160, 89, 0.15);
          background-color: rgba(18, 18, 18, 0.6);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }

        .annotation-number-badge {
          font-family: var(--font-display);
          font-size: 1.4rem;
          color: var(--accent-gold);
          font-weight: 700;
          line-height: 1;
        }

        .annotation-body {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .annotation-body h4 {
          font-size: 0.95rem;
          letter-spacing: 0.1em;
          color: var(--text-platinum);
          text-transform: uppercase;
        }

        .annotation-subtitle {
          font-size: 0.65rem;
          letter-spacing: 0.15em;
          color: var(--accent-gold);
          text-transform: uppercase;
          font-weight: 600;
        }

        .annotation-desc {
          font-size: 0.82rem;
          color: var(--text-muted);
          line-height: 1.7;
        }

        .annotation-spec-tag {
          align-self: flex-start;
          margin-top: 5px;
          font-family: var(--font-sans);
          font-size: 0.6rem;
          letter-spacing: 0.1em;
          font-weight: 600;
          text-transform: uppercase;
          background: rgba(197, 160, 89, 0.05);
          border: 1px solid rgba(197, 160, 89, 0.15);
          color: var(--accent-gold);
          padding: 4px 10px;
          border-radius: 2px;
        }
      `}</style>
    </section>
  );
}
