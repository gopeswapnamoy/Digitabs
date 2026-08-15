"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
};

export function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0.5, y: 0.5 };
    const particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles.length = 0;
      const count = Math.round(Math.min(76, Math.max(32, width / 18)));
      for (let index = 0; index < count; index += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24,
          vy: (Math.random() - 0.5) * 0.18,
          radius: Math.random() * 1.5 + 0.6,
          depth: Math.random()
        });
      }
    };

    const handleMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(10, 11, 15, 0.1)";
      context.fillRect(0, 0, width, height);

      const grid = Math.max(44, Math.min(82, width / 15));
      const drift = reduced ? 0 : (frame * 0.12) % grid;
      context.strokeStyle = "rgba(242, 242, 240, 0.055)";
      context.lineWidth = 1;

      for (let x = -grid + drift; x < width + grid; x += grid) {
        context.beginPath();
        context.moveTo(x + (pointer.x - 0.5) * 16, 0);
        context.lineTo(x - (pointer.x - 0.5) * 10, height);
        context.stroke();
      }

      for (let y = -grid + drift * 0.5; y < height + grid; y += grid) {
        context.beginPath();
        context.moveTo(0, y + (pointer.y - 0.5) * 12);
        context.lineTo(width, y - (pointer.y - 0.5) * 8);
        context.stroke();
      }

      particles.forEach((particle, index) => {
        if (!reduced) {
          particle.x += particle.vx + (pointer.x - 0.5) * particle.depth * 0.12;
          particle.y += particle.vy + (pointer.y - 0.5) * particle.depth * 0.08;
        }

        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;
        if (particle.y < -10) particle.y = height + 10;
        if (particle.y > height + 10) particle.y = -10;

        const alpha = 0.16 + particle.depth * 0.24;
        context.fillStyle = `rgba(183, 255, 94, ${alpha})`;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();

        const next = particles[index + 1];
        if (next) {
          const distance = Math.hypot(next.x - particle.x, next.y - particle.y);
          if (distance < 130) {
            context.strokeStyle = `rgba(110, 243, 214, ${0.08 * (1 - distance / 130)})`;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(next.x, next.y);
            context.stroke();
          }
        }
      });

      frame += 1;
      if (running && !reduced) {
        requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", handleMove);

    return () => {
      running = false;
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handleMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full opacity-80"
      aria-hidden="true"
    />
  );
}
