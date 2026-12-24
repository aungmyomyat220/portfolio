import Reveal from "@/components/reveal";

export default function SectionTitle({className = "", children}) {
  return (
    <Reveal as="h2" move="rise" className={`display text-[clamp(40px,5vw,68px)] ${className}`}>
      {children}
    </Reveal>
  );
}
