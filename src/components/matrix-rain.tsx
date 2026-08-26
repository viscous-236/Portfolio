"use client";

import { useEffect, useRef } from "react";

const GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789<>[]{}$#@*+=;:/\\";

type Drop = { x: number; y: number; z: number; speed: number };

export function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const base = 18;
    let w = 0;
    let h = 0;
    let drops: Drop[] = [];
    let raf = 0;
    let last = 0;

    const spawn = (randomY: boolean): Drop => ({
      x: Math.random() * 1.04 - 0.02,
      y: randomY ? Math.random() * 1.3 - 0.15 : -0.08 - Math.random() * 0.15,
      z: 0.3 + Math.random() * 0.7,
      speed: 0.4 + Math.random() * 0.6,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.floor((w * h) / 16000), 160);
      drops = Array.from({ length: count }, () => spawn(true));
      ctx.fillStyle = "#0a0a12";
      ctx.fillRect(0, 0, w, h);
    };

    const onMove = (e: MouseEvent) => {
      mouse.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (document.hidden || t - last < 55) return;
      last = t;
      ctx.fillStyle = "rgba(10, 10, 18, 0.12)";
      ctx.fillRect(0, 0, w, h);
      const sway = (mouse.current.x - 0.5) * 70;
      const lift = (mouse.current.y - 0.5) * 30;
      for (const d of drops) {
        const size = base * d.z;
        ctx.font = `${size.toFixed(1)}px ui-monospace, monospace`;
        ctx.fillStyle =
          d.z > 0.88 && Math.random() > 0.92
            ? "#d9ffe8"
            : `rgba(74, 222, 128, ${(0.1 + d.z * 0.42).toFixed(2)})`;
        ctx.fillText(
          GLYPHS[(Math.random() * GLYPHS.length) | 0],
          d.x * w + sway * d.z,
          d.y * h + lift * d.z
        );
        d.y += d.speed * d.z * 0.03;
        if (d.y > 1.1) Object.assign(d, spawn(false));
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 opacity-[0.4]"
    />
  );
}
