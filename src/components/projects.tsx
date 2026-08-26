import { projects } from "@/lib/data";
import { LogHeader } from "./log-header";
import { ProjectCard } from "./project-card";
import { Reveal } from "./reveal";

export function Projects() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <LogHeader time="12:00:03.507" service="services.registry" />

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 80} className={i === 0 ? "md:col-span-2" : ""}>
            <ProjectCard p={p} wide={i === 0} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
