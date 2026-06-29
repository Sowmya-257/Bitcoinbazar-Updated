"use client";

import { useRef, useState, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  size?: number;
}

export function SpotlightCard({
  children,
  className,
  size = 400,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPosition({ x, y });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn("relative overflow-hidden rounded-3xl", className)}
      style={{
        background: "linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(135deg, oklch(0.65 0.18 55 / 0.5), oklch(1 0 0 / 0.1)) border-box",
        border: "1px solid transparent",
      }}
    >
      <div
        className="pointer-events-none absolute z-0 transition-opacity duration-300"
        style={{
          left: `${position.x}%`,
          top: `${position.y}%`,
          width: size,
          height: size,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, oklch(0.65 0.18 55 / 0.15) 0%, transparent 70%)",
          opacity,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
