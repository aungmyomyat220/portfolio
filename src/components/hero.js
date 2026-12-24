"use client";
import {useEffect, useRef, useState} from "react";
import Image from "next/image";
import {useLocale, useTranslations} from "next-intl";
import Nav from "@/components/nav";
import SocialLinks from "@/components/social-links";
import {CV} from "@/data/links";
import {LetterPile} from "@/lib/letter-pile";

// Each line is a list of words, so the headline only wraps between them.
const HEADLINES = {
  en: [["I", "used", "to", "break", "software."], ["Now", "I", "build", "it."]],
  jp: [["壊す", "仕事から、"], ["つくる", "仕事へ。"]],
};

function Headline({locale, label}) {
  let count = 0;
  const lines = HEADLINES[locale].map((words) =>
    words.map((word) => Array.from(word).map((char, i) => ({
      char,
      index: count++,
      loose: word === "break" && i === 4,
    }))),
  );

  return (
    <h1 className="display text-[clamp(34px,10vw,52px)] md:text-[clamp(34px,4.5vw,54px)]">
      <span className="sr-only">{label}</span>
      {lines.map((words, line) => (
        <span key={line} aria-hidden="true" className={`flex flex-wrap ${locale === "en" ? "gap-x-[.24em]" : ""}`}>
          {words.map((letters, word) => (
            <span key={word} className="inline-flex whitespace-nowrap">
              {letters.map(({char, index, loose}) => (
                <span
                  key={index}
                  data-letter
                  className="letter"
                  style={{"--i": index, transform: loose ? "translate(.05em, .05em) rotate(13deg)" : undefined}}
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export default function Hero() {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const heroRef = useRef(null);
  const floorRef = useRef(null);
  const pileRef = useRef(null);
  const [mode, setMode] = useState("start");
  const broken = mode === "broken";

  useEffect(() => {
    const pile = new LetterPile(heroRef.current, floorRef.current);
    pileRef.current = pile;
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return; // a phone hiding its address bar
      width = window.innerWidth;
      if (pile.bits.length) pile.breakApart();
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      pile.stop();
    };
  }, []);

  const toggle = () => {
    if (broken) pileRef.current.repair();
    else pileRef.current.breakApart();
    setMode(broken ? "fixed" : "broken");
  };

  return (
    <header
      ref={heroRef}
      onPointerMove={(e) => broken && pileRef.current.push(e.clientX, e.clientY)}
      className="overflow-hidden"
    >
      <div className="wrap pt-5 pb-6 md:pb-10">
        <Nav/>
        <div className="mt-12 grid items-center gap-x-12 gap-y-9 md:mt-16 md:grid-cols-[minmax(0,1fr)_30%] lg:gap-x-16">
          <div>
            <p className="mb-4 text-lg font-medium text-accent">{t("name")}{t("comma")}<span className="inline-block">{t("role")}</span></p>
            <Headline locale={locale} label={t("headline")}/>
            <div ref={floorRef} className="pt-7">
              <p aria-live="polite" className="mb-8 min-h-[120px] max-w-[34em] text-lg sm:min-h-[90px] lg:min-h-[60px] text-pretty">
                {t(broken ? "broken" : mode === "fixed" ? "fixed" : "intro")}
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={CV} target="_blank" rel="noopener noreferrer" className="button border-ink bg-ink text-paper">{t("cv")}</a>
                <button type="button" onClick={toggle} className="button border-line">{t(broken ? "fix" : "break")}</button>
              </div>
              <SocialLinks className="mt-6"/>
            </div>
          </div>
          {/* To change the picture, replace public/image/portrait.jpg. */}
          <Image
            src="/image/portrait.jpg" alt={t("portrait")} width={800} height={800} priority
            sizes="(min-width: 768px) 320px, 200px"
            className="aspect-square w-[200px] rounded-full object-cover object-top max-md:order-first md:w-full md:max-w-[320px] md:justify-self-end"
          />
        </div>
      </div>
    </header>
  );
}
