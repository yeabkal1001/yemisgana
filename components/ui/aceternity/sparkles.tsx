"use client";
import React, { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface SparklesProps extends React.CanvasHTMLAttributes<HTMLCanvasElement> {
  id?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  particleDensity?: number;
  className?: string;
  particleColor?: string;
}

export const SparklesCore = ({
  id = "sparkles",
  background = "transparent",
  minSize = 0.6,
  maxSize = 1.5,
  particleDensity = 120,
  className = "",
  particleColor = "#b3e600", // Default: Lime Green
  ...props
}: SparklesProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      fadeSpeed: number;
    }> = [];

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      initParticles();
    };

    const initParticles = () => {
      if (!canvas) return;
      const w = canvas.width;
      const h = canvas.height;
      const count = Math.floor((w * h) / (80000 / particleDensity));
      particles = [];

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          size: Math.random() * (maxSize - minSize) + minSize,
          speedY: -(Math.random() * 0.3 + 0.1), // Float up
          speedX: (Math.random() * 0.2 - 0.1), // Drift slightly sideways
          opacity: Math.random(),
          fadeSpeed: (Math.random() * 0.005 + 0.001) * (Math.random() > 0.5 ? 1 : -1),
        });
      }
    };

    const animate = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = particleColor;

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity += p.fadeSpeed;

        if (p.opacity > 1 || p.opacity < 0.1) {
          p.fadeSpeed = -p.fadeSpeed;
        }

        p.opacity = Math.max(0.1, Math.min(1, p.opacity));

        // Wrap around top/sides
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;

        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [minSize, maxSize, particleDensity, particleColor]);

  return (
    <canvas
      id={id}
      ref={canvasRef}
      style={{
        background: background,
      }}
      className={cn("w-full h-full block pointer-events-none", className)}
      {...props}
    />
  );
};
