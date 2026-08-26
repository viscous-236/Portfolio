"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/lib/data";
import { LogHeader } from "./log-header";
import { Reveal } from "./reveal";

type Line = { kind: "in" | "out"; content: ReactNode };

const BANNER: Line[] = [
  {
    kind: "out",
    content: (
      <>
        vaibhav-os [v9.0.0] — engineering shell · tty1
        <br />
        type <span className="text-signal">&apos;help&apos;</span> to list commands
      </>
    ),
  },
];

export function Shell() {
  const [lines, setLines] = useState<Line[]>(BANNER);
  const [value, setValue] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const run = (raw: string): Line[] | null => {
    const cmd = raw.trim().toLowerCase();
    const out = (content: ReactNode): Line => ({ kind: "out", content });
    const a = (href: string, label: string) => (
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-info hover:underline">
        {label}
      </a>
    );

    switch (cmd) {
      case "":
        return [];
      case "help":
        return [
          out(
            <>
              available commands:
              <br />
              <span className="text-muted">
                {"  "}whoami · skills · projects · experience · contact · socials
                <br />
                {"  "}uptime · ls · cat resume.txt · clear · sudo hire-me
              </span>
            </>
          ),
        ];
      case "whoami":
        return [
          out(
            <>
              {profile.name} — {profile.roles[0]}
              <br />
              <span className="text-muted">{profile.summary}</span>
            </>
          ),
        ];
      case "skills":
        return [
          out(
            <>
              languages: C · C++ · TypeScript · Python · Solidity
              <br />
              backend: Node.js · FastAPI · PostgreSQL · Redis · Prisma
              <br />
              ops: Docker · Terraform · K8s* · OpenTelemetry · Prometheus · Grafana
              <br />
              ai: LLMs · multi-agent pipelines · RAG · vector DBs
              <br />
              onchain: Uniswap v4 Hooks · Hardhat · Monad · DeFi
            </>
          ),
        ];
      case "projects":
        return [
          out(
            <>
              → Agentic Reconciliation Engine — distributed AI reconciliation platform
              <br />
              → Ralph HQ — cross-chain MEV protection (~80% exposure cut)
              <br />
              → DORA-AI — DAO governance assistant ★ winner
              <br />
              → Reflectra — privacy-first AI wellness companion (~92% accuracy)
              <br />
              → TrendTap — social prediction market ★ track winner
              <br />
              <span className="text-muted">scroll to #services for full specs ↗</span>
            </>
          ),
        ];
      case "experience":
        return [
          out(
            <>
              [Mar–May 2026] Full Stack Intern — SG IT Infotech
              <br />
              [Jul–Sep 2025] Uniswap Hook Incubator 6.0 — Uniswap Foundation
              <br />
              [May–Jul 2025] Research Intern, DeFi — LUSIP · LNMIIT
              <br />
              [Oct 2024 – now] Lead, LNMHACKS — Cipher · LNMIIT
            </>
          ),
        ];
      case "contact":
        return [
          out(
            <>
              email : {a(`mailto:${profile.email}`, profile.email)}
              <br />
              github : {a(profile.github, "github.com/viscous-236")}
              <br />
              linkedin : {a(profile.linkedin, "vaibhav-goyal")}
              <br />
              leetcode : {a(profile.leetcode, "viscous-236")}
            </>
          ),
        ];
      case "socials":
        return [
          out(
            <>
              {a(profile.github, "github")} · {a(profile.linkedin, "linkedin")} ·{" "}
              {a(profile.leetcode, "leetcode")}
            </>
          ),
        ];
      case "uptime":
        return [out("99.99% uptime · 0 production incidents · last deploy: today")];
      case "ls":
        return [out("metrics/  traces/  services/  resume.txt  .env.secrets [permission denied]")];
      case "cat resume.txt":
        return [
          out(
            <>
              2× hackathon winner · 230+ leetcode · 3+ production apps shipped
              <br />
              full résumé: {a("/cv.pdf", "/cv.pdf")}
            </>
          ),
        ];
      case "sudo hire-me":
        return [
          out(
            <>
              <span className="text-signal">[sudo]</span> password for recruiter: ********
              <br />
              privilege escalation approved → hiring pipeline opened
              <br />
              {a(`mailto:${profile.email}?subject=Let%27s%20build%20something`, "→ initiate contact")}
            </>
          ),
        ];
      case "clear":
        setLines([]);
        return null;
      default:
        return [out(<><span className="text-alert">command not found:</span> {cmd} — try &apos;help&apos;</>)];
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = run(value);
    setLines((prev) => [...prev, { kind: "in", content: value }, ...(result ?? [])]);
    setValue("");
  };

  return (
    <section id="shell" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <LogHeader time="12:00:04.891" service="shell.interactive" />

      <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_280px]">
        <Reveal>
        <div
          onClick={() => inputRef.current?.focus()}
          className="cursor-text overflow-hidden rounded-xl border border-line bg-panel shadow-[0_20px_80px_-30px_rgba(74,222,128,0.12)]"
        >
          <div className="flex items-center gap-2 border-b border-line bg-white/[0.02] px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 text-xs text-muted">{profile.hostname}: ~ — ssh</span>
          </div>

          <div ref={bodyRef} className="h-[340px] overflow-y-auto p-4 text-xs leading-relaxed md:text-sm">
            {lines.map((l, i) => (
              <div key={i} className="mb-1 whitespace-pre-wrap break-words">
                {l.kind === "in" ? (
                  <span>
                    <span className="text-signal">➜</span> <span className="text-info">~</span>{" "}
                    <span className="text-white">{l.content}</span>
                  </span>
                ) : (
                  <span className="text-muted">{l.content}</span>
                )}
              </div>
            ))}

            <form onSubmit={submit} className="mt-1 flex items-center">
              <span className="mr-2 shrink-0">
                <span className="text-signal">➜</span> <span className="text-info">~</span>
              </span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                spellCheck={false}
                autoComplete="off"
                aria-label="terminal input"
                className="w-full bg-transparent text-white caret-transparent outline-none"
              />
              <span className="caret pointer-events-none -ml-[1ch] text-signal">▌</span>
            </form>
          </div>
        </div>
        </Reveal>

        <aside className="flex flex-col justify-between gap-4">
          <div className="rounded-xl border border-line bg-panel p-5">
            <p className="text-[11px] uppercase tracking-widest text-muted">direct channels</p>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                { label: "email", href: `mailto:${profile.email}`, display: profile.email },
                { label: "github", href: profile.github, display: "@viscous-236" },
                { label: "linkedin", href: profile.linkedin, display: "vaibhav-goyal" },
                { label: "leetcode", href: profile.leetcode, display: "230+ solved" },
              ].map((c) => (
                <li key={c.label}>
                  <p className="text-[10px] uppercase tracking-wider text-muted/50">{c.label}</p>
                  <a
                    href={c.href}
                    target={c.label === "email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="break-all text-muted transition-colors hover:text-signal"
                  >
                    {c.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-panel p-5 text-xs text-muted">
            <p className="flex items-center gap-2">
              <span className="pulse-dot inline-block size-1.5 rounded-full bg-ok text-ok" />
              response latency: usually same day
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
