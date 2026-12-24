import Contact from "@/components/contact";
import Hero from "@/components/hero";
import Path from "@/components/path";
import Skills from "@/components/skills";
import Work from "@/components/work";

export default function Home() {
  return (
    <div id="top">
      <Hero/>
      <main>
        <Work/>
        <Skills/>
        <Path/>
      </main>
      <Contact/>
    </div>
  );
}
