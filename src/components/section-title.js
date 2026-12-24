import Reveal from "@/components/reveal";

const SIZES = {
  large: "text-[clamp(46px,7vw,104px)]",
  medium: "text-[clamp(38px,5vw,72px)]",
};

export default function SectionTitle({size = "large", className = "", children}) {
  return (
    <Reveal as="h2" move="rise" className={`display ${SIZES[size]} ${className}`}>
      {children}
    </Reveal>
  );
}
