"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ01<>[]{}#$%*+=";

export function DecodeText({
  text,
  baseDelay = 0,
  className = "",
}: {
  text: string;
  baseDelay?: number;
  className?: string;
}) {
  const letters = text.split("");
  const [display, setDisplay] = useState<string[]>(letters);
  const [mounted, setMounted] = useState(false);
  const raf = useRef<number | null>(null);

  const run = (step: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (raf.current) cancelAnimationFrame(raf.current);
    const t0 = performance.now();
    const tick = (now: number) => {
      const el = now - t0;
      let done = true;
      const next = letters.map((c, i) => {
        if (c === " ") return " ";
        const revealAt = baseDelay + i * step;
        if (el < revealAt + 240) done = false;
        if (el < revealAt || (el >= revealAt && el < revealAt + 240))
          return CHARS[(Math.random() * CHARS.length) | 0];
        return c;
      });
      setDisplay(next);
      if (!done) raf.current = requestAnimationFrame(tick);
      else setDisplay(letters);
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const id = window.setTimeout(() => {
      setMounted(true);
      run(55);
    }, 80);
    return () => {
      window.clearTimeout(id);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span className={`inline-block ${className}`} onMouseEnter={() => mounted && run(35)}>
      {letters.map((c, i) => {
        const settled = display[i] === c;
        return (
          <span
            key={i}
            className={`inline-block transition-all duration-700 ease-out ${
              mounted ? "translate-y-0 opacity-100 blur-0" : "translate-y-[0.35em] opacity-0 blur-md"
            } ${settled ? "text-white" : "text-signal/90"}`}
            style={{ transitionDelay: mounted ? `${baseDelay + i * 40}ms` : "0ms" }}
          >
            {display[i] === " " ? "\u00A0" : display[i]}
          </span>
        );
      })}
    </span>
  );
}
