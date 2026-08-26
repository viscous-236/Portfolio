"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const links = [
  { label: "metrics", href: "#metrics" },
  { label: "traces", href: "#traces" },
  { label: "services", href: "#services" },
  { label: "shell", href: "#shell" },
  { label: "resume", href: "/cv.pdf", external: true },
];

export function Nav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const ids = ["top", "metrics", "traces", "services", "shell"];
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <a href="#top" className="group flex items-center gap-2 text-sm">
          <span className="pulse-dot inline-block size-2 rounded-full bg-ok text-ok" />
          <span className="text-muted">
            <span className="text-signal">➜</span> ~/
          </span>
          <span className="font-display font-semibold uppercase tracking-wide text-white group-hover:text-signal">
            {profile.handle}
          </span>
          <span className="caret text-signal">▌</span>
        </a>

        <nav className="flex items-center gap-1 overflow-x-auto text-xs sm:text-sm">
          {links.map((l) => {
            const id = l.href.slice(1);
            const isActive = !("external" in l && l.external) && active === id;
            return (
              <a
                key={l.label}
                href={l.href}
                {...("external" in l && l.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`relative rounded-md px-2.5 py-1.5 transition-colors ${
                  isActive ? "text-signal" : "text-muted hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className={isActive ? "text-signal/60" : "text-muted/60"}>./</span>
                {l.label}
                {"external" in l && l.external ? " ↗" : ""}
                <span
                  className={`absolute inset-x-2.5 -bottom-px h-px bg-signal transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
