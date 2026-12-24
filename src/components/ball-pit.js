"use client";
import {useEffect, useRef} from "react";
import TechLogo from "@/components/tech-logo";
import skills from "@/data/skills.json";
import {Balls} from "@/lib/balls";

const SIZES = {
  advanced: "size-[clamp(84px,11.4vw,164px)] text-[clamp(11px,1.25vw,18px)]",
  intermediate: "size-[clamp(68px,8.6vw,124px)] text-[clamp(10px,1.05vw,15px)]",
  basic: "size-[clamp(56px,6.6vw,94px)] text-[clamp(10px,.95vw,14px)]",
};

/** Every skill as a ball that falls in when it scrolls into view. */
export default function BallPit() {
  const ref = useRef(null);

  useEffect(() => {
    const box = ref.current;
    let balls;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      balls = new Balls(box, "fall");
      balls.lift();
      balls.paint();
      box.style.visibility = "visible";
    }, {threshold: 0.35});
    observer.observe(box);
    return () => {
      observer.disconnect();
      balls?.destroy();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="invisible relative h-[500px] cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing md:h-[clamp(420px,42vw,620px)]">
      {Object.values(skills).flat().map(({name, icon, level}) => (
        <span
          key={name}
          data-ball
          className={`absolute top-0 left-0 flex flex-col items-center justify-center gap-[6%] rounded-full bg-white leading-none font-bold text-night ${SIZES[level]}`}
        >
          <TechLogo icon={icon} className="size-[44%]"/>
          {name}
        </span>
      ))}
    </div>
  );
}
