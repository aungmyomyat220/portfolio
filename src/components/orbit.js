"use client";
import {useEffect, useRef} from "react";
import Image from "next/image";
import skills from "@/data/skills.json";
import {Balls} from "@/lib/balls";

const LOGOS = Object.values(skills).flat().filter(({level}) => level === "advanced");
const RADIUS = 42; // % of the box

/** The portrait with the strongest skills circling it. When the page breaks, everything falls. */
export default function Orbit({fallen, label}) {
  const boxRef = useRef(null);
  const ballsRef = useRef(null);

  useEffect(() => {
    ballsRef.current = new Balls(boxRef.current, "orbit");
    return () => ballsRef.current.destroy();
  }, []);

  useEffect(() => {
    ballsRef.current.setMode(fallen ? "fall" : "orbit");
  }, [fallen]);

  return (
    <div ref={boxRef} className={`relative aspect-square w-full self-end justify-self-center max-md:max-w-[440px] ${fallen ? "cursor-grab touch-pan-y select-none" : ""}`}>
      <div aria-hidden="true" className={`absolute inset-[8%] rounded-full border-2 border-dashed border-sky/35 transition-opacity ${fallen ? "opacity-0" : ""}`}/>
      {/* A demo picture. To change it, replace public/image/portrait.jpg. */}
      <Image
        data-ball src="/image/portrait.jpg" alt={label} width={960} height={960} priority draggable={false}
        sizes="(min-width: 768px) 24vw, 60vw"
        className="absolute inset-[19%] aspect-square w-[62%] rounded-full object-cover object-top"
      />
      {LOGOS.map(({name, icon}, i) => {
        const angle = (i / LOGOS.length) * Math.PI * 2;
        return (
          <span
            key={name}
            data-ball
            aria-hidden="true"
            className="absolute flex size-[14%] items-center justify-center rounded-full bg-white"
            style={{
              left: `${(43 + RADIUS * Math.cos(angle)).toFixed(2)}%`,
              top: `${(43 + RADIUS * Math.sin(angle)).toFixed(2)}%`,
            }}
          >
            <Image src={`/image/tech/${icon}.svg`} alt="" width={48} height={48} draggable={false} className="size-[58%]"/>
          </span>
        );
      })}
    </div>
  );
}
