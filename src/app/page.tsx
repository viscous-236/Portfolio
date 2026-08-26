import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Shell } from "@/components/shell";
import { Footer } from "@/components/footer";
import { ShaderBg } from "@/components/shader-bg";
import { ScrollProgress } from "@/components/scroll-progress";

export default function Home() {
  return (
    <div className="crt relative min-h-screen">
      <ShaderBg />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Skills />
        <Experience />
        <Projects />
        <Shell />
      </main>
      <Footer />
    </div>
  );
}
