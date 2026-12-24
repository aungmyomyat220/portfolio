import Reveal from "@/components/reveal";

export default function SectionTitle({className = "", children}) {
  return <Reveal as="h2" className={`display text-[30px] md:text-[36px] ${className}`}>{children}</Reveal>;
}
