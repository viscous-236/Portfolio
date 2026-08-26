import { LogHeader } from "./log-header";
import { Reveal } from "./reveal";
import { skillPanels } from "@/lib/data";

export function Skills() {
  return (
    <section id="metrics" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <LogHeader time="12:00:01.042" service="skills.metrics" />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillPanels.map((p, i) => (
          <Reveal key={p.id} delay={i * 80}>
            <div className="group h-full rounded-lg border border-line bg-panel p-5 transition-all duration-300 hover:border-muted/40">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-muted">{p.id}</p>
                  <p className="mt-1 text-[11px] text-muted/50">last 24h · avg load</p>
                </div>
                <span className="font-display text-3xl font-bold text-white transition-colors group-hover:text-signal">
                  {p.stat}
                </span>
              </div>

              <svg
                viewBox="0 0 64 16"
                preserveAspectRatio="none"
                className="my-4 h-10 w-full text-signal/60"
              >
                <polyline
                  points={p.spark}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              <div className="flex flex-wrap gap-1.5">
                {p.chips.map((c) => (
                  <span
                    key={c}
                    className="rounded border border-line bg-white/[0.03] px-2 py-0.5 text-[11px] text-muted transition-colors hover:border-signal/40 hover:text-white"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal delay={skillPanels.length * 80}>
          <div className="flex h-full flex-col justify-between rounded-lg border border-dashed border-line bg-transparent p-5">
            <p className="text-[11px] uppercase tracking-widest text-muted">education.degree</p>
            <div className="mt-4">
              <p className="text-sm font-semibold leading-snug text-white">
                The LNM Institute of Information Technology
              </p>
              <p className="mt-1 text-xs text-muted">B.Tech — Computer Science & Engineering</p>
              <p className="mt-1 text-[11px] text-muted/50">2024 – Present · Jaipur, India</p>
            </div>
            <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-ok">
              <span className="pulse-dot inline-block size-1.5 rounded-full bg-ok text-ok" />
              enrolled · in progress
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
