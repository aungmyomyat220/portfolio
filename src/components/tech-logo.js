import Image from "next/image";

/** Decorative: the name of the skill always stands beside or below it. */
export default function TechLogo({icon, className}) {
  return <Image src={`/image/tech/${icon}.svg`} alt="" width={64} height={64} draggable={false} className={className}/>;
}
