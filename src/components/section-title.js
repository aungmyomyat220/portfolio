import Reveal from "@/components/reveal";

export default function SectionTitle({className = "", children}) {
  return <Reveal as="h2" className={`display text-[clamp(36px,4.4vw,60px)] ${className}`}>{children}</Reveal>;
}
