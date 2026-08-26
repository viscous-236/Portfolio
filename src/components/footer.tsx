import { profile } from "@/lib/data";
import { Reveal } from "./reveal";

export function Footer() {
  return (
    <footer className="border-t border-line/70">
      <Reveal><div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-8 text-xs text-muted md:flex-row md:items-center md:px-6">
        <p>
          <span className="text-signal">$</span> echo{" "}
          <span className="text-info">&quot;© 2026 {profile.name}&quot;</span>
        </p>
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <span className="pulse-dot inline-block size-1.5 rounded-full bg-ok text-ok" />
            all systems operational
          </span>
          <a href="#top" className="transition-colors hover:text-white">
            ↑ cd ~
          </a>
        </div>
      </div>
      </Reveal>
    </footer>
  );
}
