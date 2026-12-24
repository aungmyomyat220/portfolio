import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Memories from "@/components/memories";
import Skills from "@/components/skills";
import Timeline from "@/components/timeline";
import Work from "@/components/work";

export default function Home() {
  return (
    <div id="top">
      <Hero/>
      <main>
        <Work/>
        <Timeline/>
        <Skills/>
        <Memories/>
      </main>
      <Footer/>
    </div>
  );
}
