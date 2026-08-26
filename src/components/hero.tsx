"use client";

import { useEffect, useRef, useState } from "react";
import { heroStats, profile, statusStrip } from "@/lib/data";
import { Counter } from "./reveal";
import { DecodeText } from "./decode-text";

function useTypewriter(words: string[], typeMs = 65, deleteMs = 30, pauseMs = 1700) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t: number;
    if (!del && text === word) {
      t = window.setTimeout(() => setDel(true), pauseMs);
    } else if (del && text === "") {
      t = window.setTimeout(() => {
        setDel(false);
        setI((v) => v + 1);
      }, 350);
    } else {
      t = window.setTimeout(
        () => setText(word.slice(0, text.length + (del ? -1 : 1))),
        del ? deleteMs : typeMs
      );
    }
    return () => clearTimeout(t);
  }, [text, del, i, words, typeMs, deleteMs, pauseMs]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(profile.roles);
  const contentRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(window.scrollY / (window.innerHeight * 0.9), 1);
      if (contentRef.current) {
        contentRef.current.style.opacity = String(1 - p * 0.6);
        contentRef.current.style.transform = `translateY(${(p * 70).toFixed(1)}px)`;
      }
      if (gridRef.current) {
        gridRef.current.style.transform = `translateY(${(window.scrollY * 0.25).toFixed(1)}px)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pt-14">
      <div ref={gridRef} className="bg-grid absolute inset-0" />
      <div className="beam" />

      <div
        ref={contentRef}
        className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 will-change-transform md:px-6 md:pb-24 md:pt-24"
      >
        <div className="mb-10 flex flex-wrap items-center gap-2 text-[11px] tracking-wider">
          {statusStrip.map((s) => (
            <span
              key={s.k}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel/80 px-3 py-1"
            >
              <span className="text-muted">{s.k}:</span>
              <span className={s.live ? "flex items-center gap-1.5 text-ok" : "text-foreground"}>
                {s.live && (
                  <span className="pulse-dot inline-block size-1.5 rounded-full bg-ok text-ok" />
                )}
                {s.v}
              </span>
            </span>
          ))}
        </div>

        <p className="mb-4 text-sm text-muted">
          <span className="text-signal">$</span> whoami
        </p>

        <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl">
          <DecodeText text={profile.name.split(" ")[0]} baseDelay={150} />
          <span className="text-glow-signal text-signal">.</span>
          <br />
          <DecodeText text={profile.name.split(" ")[1]} baseDelay={620} />
        </h1>

        <div className="mt-6 flex h-7 items-center text-lg text-signal sm:text-xl md:text-2xl">
          <span className="mr-2 text-muted">&gt;</span>
          <span>{typed}</span>
          <span className="caret ml-1 inline-block w-2.5 bg-signal">&nbsp;</span>
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
          {profile.summary}
        </p>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-4">
          {heroStats.map((s) => (
            <div key={s.label} className="bg-panel p-5 transition-colors hover:bg-white/[0.025]">
              <div className="font-display text-3xl font-bold text-white md:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs text-muted">{s.label}</div>
              <div className="mt-2 text-[11px] text-muted/50">{s.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
