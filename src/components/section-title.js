import Reveal from "@/components/reveal";

export default function SectionTitle({className = "", children}) {
  return (
    <Reveal as="h2" move="rise" className={`display text-[44px] md:text-[80px] ${className}`}>
      {children}
    </Reveal>
  );
}
