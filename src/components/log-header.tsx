"use client";

import { useInView } from "./reveal";

export function LogHeader({
  time,
  service,
}: {
  time: string;
  service: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);

  return (
    <div ref={ref} className="flex items-center gap-3">
      <div
        className={`flex flex-wrap items-baseline gap-x-2 text-xs transition-all duration-700 ease-out md:text-sm ${
          inView ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <span className="font-semibold text-signal">[INFO]</span>
        <span className="text-muted/60">{time}Z</span>
        <span className="text-muted">::</span>
        <span className="text-white">loading {service}</span>
      </div>
      <div className="h-px flex-1 overflow-hidden bg-line/40">
        <div
          className="h-full bg-gradient-to-r from-signal/80 via-signal/30 to-transparent transition-[width] duration-1000 ease-out"
          style={{ width: inView ? "100%" : "0%" }}
        />
      </div>
    </div>
  );
}
