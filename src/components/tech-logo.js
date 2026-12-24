import Image from "next/image";

/** Decorative: the name of the skill always stands beside it. */
export default function TechLogo({icon}) {
  return (
    <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-line bg-white">
      <Image src={`/image/tech/${icon}.svg`} alt="" width={30} height={30} className="size-[30px]"/>
    </span>
  );
}
