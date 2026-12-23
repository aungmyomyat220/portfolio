"use client";
import {useEffect, useRef, useState} from "react";
import {prefersCalm} from "@/lib/motion";

// The 9 by 9 board from the app, in Burmese numerals.
const NUMBERS = "၃ ၁၀ ၅ ၁၀ ၇ ၂ ၅ ၂ ၇ ၈ ၆ ၄ ၅ ၃ ၁ ၁၀ ၈ ၆ ၇ ၂ ၉ ၄ ၉ ၆ ၉ ၄ ၁ ၈ ၅ ၁၀ ၆ ၃ ၈ ၄ ၁ ၆ ၃ ၁ ၉ ၁ ၉ ၇ ၉ ၇ ၅ ၂ ၇ ၄ ၁၀ ၅ ၂ ၈ ၃ ၁၀ ၇ ၄ ၉ ၂ ၉ ၄ ၉ ၆ ၁ ၂ ၁၀ ၈ ၇ ၅ ၃ ၄ ၂ ၁၀ ၁ ၆ ၃ ၆ ၁ ၈ ၃ ၈ ၅".split(" ");
const WIDE_SCREEN_CELLS = 45; // larger screens show five rows

/** A number is picked again and again, the way people point at the board. */
export default function BayDinBoard() {
  const ref = useRef(null);
  const [picked, setPicked] = useState(22);

  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = setInterval(() => {
        if (!prefersCalm()) setPicked(Math.floor(Math.random() * WIDE_SCREEN_CELLS));
      }, 700);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <div ref={ref} className="mt-3 grid grid-cols-9 gap-1">
      {NUMBERS.map((number, i) => (
        <span
          key={i}
          className={`${i < WIDE_SCREEN_CELLS ? "flex" : "flex md:hidden"} aspect-square items-center justify-center rounded-md text-xl leading-none transition-colors duration-200 hover:bg-peach hover:text-maroon ${i === picked ? "bg-peach text-maroon" : "bg-maroon-cell"}`}
        >
          {number}
        </span>
      ))}
    </div>
  );
}
