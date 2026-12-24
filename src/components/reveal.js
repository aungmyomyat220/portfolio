"use client";
import {useEffect, useRef} from "react";
import {prefersCalm} from "@/lib/motion";

/** Animates its content once, when it first scrolls into view. Without motion or JavaScript it is simply there. */
export default function Reveal({as: Tag = "div", ...props}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (prefersCalm()) return;
      el.animate([{transform: "translateY(24px)", opacity: 0}, {}], {duration: 600, easing: "cubic-bezier(.2,.8,.2,1)"});
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <Tag ref={ref} {...props}/>;
}
