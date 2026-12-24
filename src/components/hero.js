"use client";
import {useEffect, useRef, useState} from "react";
import {useLocale, useTranslations} from "next-intl";
import Nav from "@/components/nav";
import Orbit from "@/components/orbit";
import {CV} from "@/data/links";
import {LetterPile} from "@/lib/letter-pile";

// Each line is a list of words, so the headline only wraps between them.
const HEADLINES = {
  en: [["I", "used", "to", "break", "software."], ["Now", "I", "build", "it."]],
  jp: [["壊す", "仕事から、"], ["つくる", "仕事へ。"]],
};

const BUTTON = "inline-flex min-h-[60px] items-center rounded-md border-2 px-[30px] text-[19px] font-bold transition-transform active:scale-96";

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
    <h1 className="display text-[13.6vw] leading-none md:text-[clamp(46px,6.9vw,100px)]">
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
      className={`overflow-hidden transition-colors duration-350 ${broken ? "bg-orange text-night" : "bg-navy text-white"}`}
    >
      <div className="wrap flex min-h-[760px] flex-col pt-6 pb-11">
        <Nav/>
        <div className="mt-12 grid grow gap-x-[4%] gap-y-12 md:grid-cols-[minmax(0,1fr)_38%]">
          <div className="flex h-full flex-col">
            <p className="mb-6 text-[clamp(22px,2.2vw,30px)] leading-snug font-bold">
              {t("name")}
              <span className={`block font-medium ${broken ? "" : "text-sky"}`}>{t("role")}</span>
            </p>
            <Headline locale={locale} label={t("headline")}/>
            <div className="mt-auto pt-14">
              <div ref={floorRef}>
                <p aria-live="polite" className="mb-7 min-h-[96px] max-w-[30em] text-xl text-pretty">
                  {t(broken ? "broken" : mode === "fixed" ? "fixed" : "intro")}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={CV} target="_blank" rel="noopener noreferrer"
                    className={`${BUTTON} ${broken ? "border-night bg-night text-white" : "border-white bg-white text-navy"}`}
                  >
                    {t("cv")}
                  </a>
                  <button type="button" onClick={toggle} className={BUTTON}>{t(broken ? "fix" : "break")}</button>
                </div>
              </div>
            </div>
          </div>
          <Orbit fallen={broken} label={t("portrait")}/>
        </div>
      </div>
    </header>
  );
}
