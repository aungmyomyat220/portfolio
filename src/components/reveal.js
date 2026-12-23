"use client";
import {useEffect, useRef} from "react";
import {prefersCalm} from "@/lib/motion";

const MOVES = {
  rise: {from: {transform: "translateY(70px)", opacity: 0}, duration: 700},
  lift: {from: {transform: "translateY(45%)"}, duration: 1100},
  wipe: {from: {clipPath: "inset(0 100% 0 0)"}, to: {clipPath: "inset(0)"}, duration: 900},
};

/** Animates its content once, when it first scrolls into view. Without motion or JavaScript it is simply there. */
export default function Reveal({as: Tag = "div", move, delay = 0, ...props}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const {from, to = {}, duration} = MOVES[move];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (prefersCalm()) return;
      el.animate([from, to], {duration, delay, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards"});
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [move, delay]);

  return <Tag ref={ref} {...props}/>;
}
