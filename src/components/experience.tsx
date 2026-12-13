"use client";

import { useState } from "react";
import { traceAxis, traces } from "@/lib/data";
import { LogHeader } from "./log-header";
import { Reveal, useInView } from "./reveal";

function TraceChart() {
  const [open, setOpen] = useState<number | null>(null);
  const { ref, inView } = useInView<HTMLDivElement>(0.25);

  return (
    <div ref={ref} className="overflow-x-auto">
      <div className="min-w-[640px]">
        <div className="relative mb-3 h-4 border-b border-line/60">
          {traceAxis.map((t) => (
            <span
              key={t.label}
              className="absolute -translate-x-1/2 text-[10px] text-muted/50"
              style={{ left: `${t.at}%` }}
            >
              {t.label === "now" ? "now ▸" : t.label}
            </span>
          ))}
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 right-0">
            {traceAxis.map((t) => (
              <div
                key={t.label}
                className="absolute inset-y-0 w-px bg-white/[0.04]"
                style={{ left: `${t.at}%` }}
              />
            ))}
          </div>

          {traces.map((tr, i) => (
            <div key={tr.org} className="relative z-10 mb-1">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className={`grid w-full grid-cols-[150px_1fr] items-center gap-3 rounded-md px-2 py-2 text-left transition-colors md:grid-cols-[240px_1fr] ${
                  open === i ? "bg-white/[0.04]" : "hover:bg-white/[0.025]"
                }`}
              >
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-white">{tr.org}</span>
                  <span className="block truncate text-[10px] text-muted">{tr.role}</span>
                </span>

                <span className="relative block h-7">
                  <span
                    className="trace-fill absolute top-1 flex h-5 items-center justify-end rounded-sm pr-1.5"
                    style={{
                      left: `${tr.left}%`,
                      width: inView ? `${tr.width}%` : "0%",
                      borderTop: `1px solid ${tr.color}aa`,
                      borderBottom: `1px solid ${tr.color}aa`,
                      borderRight: `1px solid ${tr.color}`,
                      borderLeft: `1px solid ${tr.color}55`,
                      transitionDelay: `${i * 120}ms`,
                    }}
                  >
                    <span
                      className="whitespace-nowrap rounded px-1 py-px text-[9px] font-semibold"
                      style={{ color: tr.color, border: `1px solid ${tr.color}66` }}
                    >
                      {tr.duration}
                    </span>
                  </span>
                </span>
              </button>

              {open === i && (
                <div className="mb-2 grid grid-cols-[150px_1fr] gap-3 px-2 md:grid-cols-[240px_1fr]">
                  <span className="text-right text-[10px] text-muted/70">
                    {tr.period}
                    <br />
                    span #{String(i + 1).padStart(2, "0")}
                  </span>
                  <ul className="space-y-1.5 rounded-md border border-line bg-panel p-3">
                    {tr.points.length === 0 && !tr.links?.length && (
                      <li className="flex gap-2 text-xs leading-relaxed text-muted">
                        <span style={{ color: tr.color }}>▸</span>
                        <span>
                          {tr.role} · {tr.period}
                        </span>
                      </li>
                    )}
                    {tr.points.map((pt) => (
                      <li key={pt} className="flex gap-2 text-xs leading-relaxed text-muted">
                        <span style={{ color: tr.color }}>▸</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                    {tr.links && (
                      <li className="flex flex-wrap gap-2 pt-1">
                        {tr.links.map((l) => (
                          <a
                            key={l.label}
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded border border-line px-2 py-0.5 text-[10px] text-info transition-colors hover:bg-white/5 hover:text-white"
                          >
                            [ {l.label} ↗ ]
                          </a>
                        ))}
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="reveal in-view mt-3 text-[10px] text-muted/40">
          click a trace to expand · waterfall rendered jaeger-style · total span duration ≈ 27 mo
        </p>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="traces" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <LogHeader time="12:00:02.118" service="experience.traces" />

      <Reveal className="mt-10">
        <div className="rounded-xl border border-line bg-panel/50 p-4 md:p-6">
          <TraceChart />
        </div>
      </Reveal>
    </section>
  );
}
