"use client";

import { useState, useRef, MouseEvent } from "react";

export function useTilt(maxTilt = 8) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)"
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = elementRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Mouse position relative to the element's top-left corner
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Map mouse position from center (-0.5 to 0.5)
    const x = (mouseX / width) - 0.5;
    const y = (mouseY / height) - 0.5;

    // Calculate rotation angles
    const rotateX = -(y * maxTilt);
    const rotateY = x * maxTilt;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: "transform(0.1s) cubic-bezier(0.25, 1, 0.5, 1)",
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(197, 160, 89, 0.15)"
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
      boxShadow: "none"
    });
  };

  return {
    elementRef,
    style,
    handleMouseMove,
    handleMouseLeave
  };
}
