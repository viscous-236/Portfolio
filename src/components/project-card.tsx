"use client";

import type { Project } from "@/lib/data";
import { ScrambleText, Spotlight, Tilt } from "./tilt";

export function ProjectCard({ p, wide = false }: { p: Project; wide?: boolean }) {
  return (
    <Tilt className="h-full">
      <article
        className="group relative h-full rounded-lg border border-line bg-panel p-5"
        style={{ ["--accent" as string]: p.color }}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ boxShadow: `inset 0 0 0 1px ${p.color}55, 0 8px 40px -18px ${p.color}55` }}
        />
        <Spotlight color={p.color} />

        <span className="absolute -top-2.5 right-4 bg-background px-1.5 text-[10px] tracking-widest text-muted/60">
          {p.index}
        </span>

        <div className="flex items-center justify-between gap-3">
          <span className="truncate text-[11px] text-muted">svc://{p.id}</span>
          <span
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider"
            style={{
              color: p.color,
              borderColor: `${p.color}44`,
            }}
          >
            {p.pulse && (
              <span
                className="pulse-dot inline-block size-1.5 rounded-full"
                style={{ background: p.color, color: p.color }}
              />
            )}
            {p.status}
          </span>
        </div>

        <h3 className="font-display mt-3 text-lg font-bold uppercase tracking-wide text-white md:text-xl">
          <ScrambleText text={p.name} />
          <span className="text-muted/40"> /</span>
        </h3>
        <p className="mt-0.5 text-xs" style={{ color: `${p.color}cc` }}>
          {p.tagline}
        </p>

        <ul className={`mt-4 gap-x-6 space-y-2 ${wide ? "md:columns-2" : ""}`}>
          {p.metrics.map((m) => (
            <li
              key={m}
              className={`flex gap-2 text-xs leading-relaxed text-muted ${
                wide ? "break-inside-avoid" : ""
              }`}
            >
              <span style={{ color: p.color }}>▸</span>
              <span>{m}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <span
              key={t}
              className="rounded border border-line bg-white/[0.03] px-2 py-0.5 text-[11px] text-muted transition-colors hover:text-white"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
          {p.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-[var(--accent)] hover:bg-transparent hover:text-[var(--accent)]"
            >
              [ {l.label} ↗ ]
            </a>
          ))}
        </div>
      </article>
    </Tilt>
  );
}
