import { About } from "@/components/about/about";
import { Contact } from "@/components/contact/contact";
import { Experience } from "@/components/experience/experience";
import { FluidCursorHero } from "@/components/fluid-cursor/fluid-cursor-hero";
import { Footer } from "@/components/footer/footer";
import { AnchorScroll } from "@/components/navigation/anchor-scroll";
import { Header } from "@/components/navigation/header";
import { Projects } from "@/components/projects/projects";

export default function Page() {
  return (
    <main className="isolate min-h-screen bg-background text-foreground">
      <AnchorScroll />
      <Header />
      <FluidCursorHero />
      <Projects />
      <About />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
