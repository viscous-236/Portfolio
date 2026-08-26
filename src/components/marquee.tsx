import { skillPanels } from "@/lib/data";

export function Marquee() {
  const items = skillPanels.flatMap((p) => p.chips);
  const row = [...items, ...items];

  return (
    <div className="relative border-y border-line/60 bg-background/40 py-6 [perspective:700px]">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max items-center gap-8 [transform:rotateX(16deg)_scale(1.04)]">
          {row.map((c, i) => (
            <span
              key={`${c}-${i}`}
              className="flex items-center gap-8 whitespace-nowrap text-xs tracking-wider text-muted"
            >
              <span className="text-signal/60">◆</span>
              {c}
            </span>
          ))}
        </div>
      </div>
      <p className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] tracking-widest text-muted/40">
        tech.stack — live feed
      </p>
    </div>
  );
}
