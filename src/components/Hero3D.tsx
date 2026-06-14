"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// Watch Mesh Component
function ProceduralWatch() {
  const watchRef = useRef<THREE.Group>(null);
  const hourHandRef = useRef<THREE.Mesh>(null);
  const minuteHandRef = useRef<THREE.Mesh>(null);
  const secondHandRef = useRef<THREE.Mesh>(null);

  // Rotate watch hands based on current time & rotate watch slowly + mouse drag perspective
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Slow ambient rotation
    if (watchRef.current) {
      watchRef.current.rotation.y = time * 0.12;
      watchRef.current.rotation.x = Math.sin(time * 0.2) * 0.1;
      
      // Subtly follow mouse coordinates
      const targetX = state.pointer.x * 0.35;
      const targetY = state.pointer.y * 0.25;
      watchRef.current.rotation.y += (targetX - watchRef.current.rotation.y) * 0.1;
      watchRef.current.rotation.x += (-targetY - watchRef.current.rotation.x) * 0.1;
    }

    // Dynamic Watch hands rotation
    const date = new Date();
    const hours = date.getHours() % 12;
    const minutes = date.getMinutes();
    const seconds = date.getSeconds() + date.getMilliseconds() / 1000;

    if (hourHandRef.current) {
      hourHandRef.current.rotation.z = -((hours + minutes / 60) * (Math.PI / 6));
    }
    if (minuteHandRef.current) {
      minuteHandRef.current.rotation.z = -((minutes + seconds / 60) * (Math.PI / 30));
    }
    if (secondHandRef.current) {
      secondHandRef.current.rotation.z = -(seconds * (Math.PI / 30));
    }
  });

  return (
    <group ref={watchRef} position={[0, -0.2, 0]} scale={1.25}>
      {/* 1. Watch Case (Polished Gold Metal) */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.5, 1.5, 0.4, 64]} />
        <meshPhysicalMaterial
          color="#d4af37"
          metalness={0.95}
          roughness={0.15}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          reflectivity={1.0}
        />
      </mesh>

      {/* Lugs (Strap attachments) - Top and Bottom */}
      <group position={[0, 0, 0]}>
        {/* Top Lugs */}
        <mesh position={[-0.7, 1.55, 0]} rotation={[0.1, 0, -0.2]}>
          <boxGeometry args={[0.3, 0.6, 0.35]} />
          <meshPhysicalMaterial color="#d4af37" metalness={0.95} roughness={0.15} />
        </mesh>
        <mesh position={[0.7, 1.55, 0]} rotation={[0.1, 0, 0.2]}>
          <boxGeometry args={[0.3, 0.6, 0.35]} />
          <meshPhysicalMaterial color="#d4af37" metalness={0.95} roughness={0.15} />
        </mesh>

        {/* Bottom Lugs */}
        <mesh position={[-0.7, -1.55, 0]} rotation={[-0.1, 0, 0.2]}>
          <boxGeometry args={[0.3, 0.6, 0.35]} />
          <meshPhysicalMaterial color="#d4af37" metalness={0.95} roughness={0.15} />
        </mesh>
        <mesh position={[0.7, -1.55, 0]} rotation={[-0.1, 0, -0.2]}>
          <boxGeometry args={[0.3, 0.6, 0.35]} />
          <meshPhysicalMaterial color="#d4af37" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>

      {/* 2. Bezel (Notched Ring) */}
      <mesh position={[0, 0.21, 0]}>
        <cylinderGeometry args={[1.48, 1.48, 0.08, 64]} />
        <meshPhysicalMaterial
          color="#b5942f"
          metalness={0.95}
          roughness={0.2}
          bumpScale={0.05}
        />
      </mesh>

      {/* 3. Crown (Adjuster on side) */}
      <mesh position={[1.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.2, 0.3, 20]} />
        <meshPhysicalMaterial color="#d4af37" metalness={0.95} roughness={0.15} />
      </mesh>

      {/* 4. Dial Background (Matte Charcoal & Gold) */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[1.38, 1.38, 0.02, 64]} />
        <meshPhysicalMaterial
          color="#121212"
          metalness={0.3}
          roughness={0.6}
        />
      </mesh>

      {/* Gold Rim Inside Dial */}
      <mesh position={[0, 0.231, 0]}>
        <ringGeometry args={[1.34, 1.37, 64]} />
        <meshPhysicalMaterial color="#d4af37" metalness={0.9} roughness={0.2} side={THREE.DoubleSide} />
      </mesh>

      {/* Hour Markers (12, 3, 6, 9) */}
      {/* 12 o'clock (Double diamond design) */}
      <mesh position={[0, 0.235, -1.2]}>
        <boxGeometry args={[0.1, 0.04, 0.2]} />
        <meshPhysicalMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} metalness={0.9} roughness={0.05} />
      </mesh>
      {/* 3 o'clock */}
      <mesh position={[1.2, 0.235, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[0.08, 0.04, 0.15]} />
        <meshPhysicalMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* 6 o'clock */}
      <mesh position={[0, 0.235, 1.2]}>
        <boxGeometry args={[0.08, 0.04, 0.15]} />
        <meshPhysicalMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* 9 o'clock */}
      <mesh position={[-1.2, 0.235, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[0.08, 0.04, 0.15]} />
        <meshPhysicalMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Small tick marks around dial */}
      {Array.from({ length: 12 }).map((_, idx) => {
        if (idx % 3 === 0) return null; // Skip 12, 3, 6, 9
        const theta = (idx * Math.PI) / 6;
        return (
          <mesh
            key={idx}
            position={[Math.sin(theta) * 1.2, 0.235, Math.cos(theta) * -1.2]}
            rotation={[0, -theta, 0]}
          >
            <boxGeometry args={[0.04, 0.03, 0.08]} />
            <meshPhysicalMaterial color="#8c7853" metalness={0.8} roughness={0.2} />
          </mesh>
        );
      })}

      {/* 5. Watch Hands */}
      {/* Hour Hand (Thicker Gold) */}
      <mesh ref={hourHandRef} position={[0, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.08, 0.75, 0.03]} />
        <meshPhysicalMaterial color="#ffffff" roughness={0.1} metalness={0.9} />
      </mesh>

      {/* Minute Hand (Thinner Gold) */}
      <mesh ref={minuteHandRef} position={[0, 0.245, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.05, 1.15, 0.03]} />
        <meshPhysicalMaterial color="#ffffff" roughness={0.1} metalness={0.9} />
      </mesh>

      {/* Second Hand (Red/Gold Needle) */}
      <mesh ref={secondHandRef} position={[0, 0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.02, 1.25, 0.01]} />
        <meshPhysicalMaterial color="#c5a059" roughness={0.1} metalness={0.9} />
      </mesh>

      {/* Center Cap */}
      <mesh position={[0, 0.255, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.03, 16]} />
        <meshPhysicalMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* 6. Sapphire Glass Cover (Semi-transparent reflection) */}
      <mesh position={[0, 0.27, 0]}>
        <cylinderGeometry args={[1.4, 1.4, 0.04, 32]} />
        <meshPhysicalMaterial
          transparent
          opacity={0.18}
          color="#e5e4e2"
          roughness={0.05}
          metalness={0.1}
          transmission={0.9}
          ior={1.5}
          thickness={0.1}
          specularIntensity={1.0}
        />
      </mesh>

      {/* 7. Watch Strap (Black Textured Leather look) */}
      <group>
        {/* Top Strap */}
        <mesh position={[0, 2.3, -0.05]}>
          <boxGeometry args={[1.0, 1.5, 0.2]} />
          <meshPhysicalMaterial color="#1a1a1a" roughness={0.8} metalness={0.1} />
        </mesh>
        {/* Bottom Strap */}
        <mesh position={[0, -2.3, -0.05]}>
          <boxGeometry args={[1.0, 1.5, 0.2]} />
          <meshPhysicalMaterial color="#1a1a1a" roughness={0.8} metalness={0.1} />
        </mesh>
      </group>
    </group>
  );
}

export default function Hero3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-background-overlay"></div>
      
      {/* 3D WebGL Canvas */}
      <div className="hero-canvas-container">
        {mounted ? (
          <Canvas camera={{ position: [0, 0, 4.5], fov: 60 }} shadows>
            <ambientLight intensity={0.4} />
            
            {/* Museum Spotlight lighting */}
            <spotLight position={[5, 10, 5]} angle={0.3} penumbra={1} intensity={1.5} castShadow />
            <directionalLight position={[-5, 5, 2]} intensity={0.8} color="#e5e4e2" />
            <pointLight position={[0, -3, 3]} intensity={0.8} color="#c5a059" />
            <pointLight position={[3, 3, -2]} intensity={0.4} color="#ffffff" />
            
            <ProceduralWatch />
            <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 2.5} />
          </Canvas>
        ) : (
          <div className="canvas-placeholder">
            <div className="spinner"></div>
          </div>
        )}
      </div>

      {/* Editorial Content */}
      <div className="hero-content-overlay">
        <span className="hero-label animate-fade-in">MAFIOSO JEWELZ — ACQUISITIONS SECURE</span>
        <h2 className="hero-main-title animate-fade-in">
          TIME.<br />
          <span className="gold-text">ACQUIRED.</span>
        </h2>
        <div className="hero-divider animate-fade-in"></div>
        <p className="hero-description animate-fade-in">
          We operate a private global acquisition network, matching discerning collectors with the world’s most coveted luxury timepieces and bespoke diamond creations.
        </p>
        <div className="hero-cta-container animate-fade-in">
          <a href="#featured-collection" className="btn-luxury btn-luxury-solid">Explore Ledger</a>
          <a href="#sourcing-network" className="btn-luxury">Request Sourcing</a>
        </div>
      </div>

      {/* Interactive Micro Scroll Indicator */}
      <div className="scroll-indicator">
        <span className="scroll-line"></span>
        <span className="scroll-text">VAULT LEDGER</span>
      </div>

      <style jsx>{`
        .hero-section {
          position: relative;
          width: 100vw;
          height: 100vh;
          overflow: hidden;
          background-color: var(--bg-matte-black);
          display: flex;
          align-items: center;
        }

        .hero-background-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at 60% 50%, rgba(197, 160, 89, 0.03) 0%, transparent 70%);
          z-index: 1;
          pointer-events: none;
        }

        .hero-canvas-container {
          position: absolute;
          top: 0;
          right: 0;
          width: 60%;
          height: 100%;
          z-index: 2;
        }

        @media (max-width: 992px) {
          .hero-canvas-container {
            width: 100%;
            opacity: 0.65;
          }
        }

        .canvas-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--bg-matte-black);
        }

        .spinner {
          width: 40px;
          height: 40px;
          border: 1px solid var(--accent-gold-dim);
          border-top: 1px solid var(--accent-gold);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .hero-content-overlay {
          position: relative;
          z-index: 3;
          width: 45%;
          max-width: 600px;
          margin-left: 10%;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 25px;
          padding: 20px;
        }

        @media (max-width: 992px) {
          .hero-content-overlay {
            width: 85%;
            margin-left: 7.5%;
            background: rgba(5,5,5,0.7);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            padding: 40px;
            border: 1px solid rgba(197,160,89,0.05);
          }
        }

        .hero-label {
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          color: var(--accent-gold);
          animation-delay: 0.1s;
        }

        .hero-main-title {
          font-size: 4.2rem;
          line-height: 1.1;
          letter-spacing: 0.1em;
          font-weight: 700;
          animation-delay: 0.2s;
        }

        @media (max-width: 768px) {
          .hero-main-title {
            font-size: 2.8rem;
          }
        }

        .hero-divider {
          width: 60px;
          height: 1px;
          background-color: var(--accent-gold-dim);
          animation-delay: 0.3s;
        }

        .hero-description {
          font-size: 0.95rem;
          color: var(--text-muted);
          font-weight: 300;
          letter-spacing: 0.05em;
          animation-delay: 0.4s;
        }

        .hero-cta-container {
          display: flex;
          gap: 20px;
          margin-top: 15px;
          animation-delay: 0.5s;
        }

        @media (max-width: 480px) {
          .hero-cta-container {
            flex-direction: column;
            width: 100%;
          }
          .hero-cta-container :global(.btn-luxury) {
            width: 100%;
            text-align: center;
          }
        }

        .scroll-indicator {
          position: absolute;
          bottom: 50px;
          left: 10%;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .scroll-line {
          width: 40px;
          height: 1px;
          background-color: var(--accent-gold-dim);
          position: relative;
          overflow: hidden;
        }

        .scroll-line::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 15px;
          height: 100%;
          background-color: var(--accent-gold);
          animation: scrollLineAnim 2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }

        @keyframes scrollLineAnim {
          0% { transform: translateX(-20px); }
          100% { transform: translateX(50px); }
        }

        .scroll-text {
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.25em;
          color: var(--text-muted);
          text-transform: uppercase;
        }
      `}</style>
    </section>
  );
}
