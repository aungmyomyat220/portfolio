import Image from "next/image";

/** Decorative: the name of the skill always stands beside it. */
export default function TechLogo({icon}) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-white">
      <Image src={`/image/tech/${icon}.svg`} alt="" width={24} height={24} className="size-6"/>
    </span>
  );
}
