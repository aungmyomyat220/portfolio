import Link from "next/link";
import {useLocale, useTranslations} from "next-intl";
import {getTranslations} from "next-intl/server";
import Contact from "@/components/contact";
import Nav from "@/components/nav";
import Reveal from "@/components/reveal";
import TechLogo from "@/components/tech-logo";
import skills from "@/data/skills.json";

const LEVELS = ["basic", "intermediate", "advanced"];
const PANELS = {
  frontend: "bg-sky text-night",
  backend: "bg-amber text-night",
  tools: "bg-navy text-white dark:bg-[#132c66]",
};

export async function generateMetadata({params}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "Meta"});
  return {title: t("techTitle"), description: t("techDescription")};
}

function Skill({name, icon, level, delay}) {
  const t = useTranslations("Skills");
  const filled = LEVELS.indexOf(level) + 1;
  return (
    <Reveal as="li" move="rise" delay={delay} className="group flex items-center gap-5">
      <span className="flex size-[88px] shrink-0 items-center justify-center rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(.3,2,.5,1)] motion-safe:group-hover:scale-112 motion-safe:group-hover:-rotate-12 md:size-[104px]">
        <TechLogo icon={icon} className="size-[56%]"/>
      </span>
      <span>
        <span className="block text-[28px] leading-tight font-bold tracking-[-.02em]">{name}</span>
        <span className="mt-1.5 flex items-center gap-2.5">
          <span aria-hidden="true" className="flex gap-1">
            {LEVELS.map((step, i) => (
              <span key={step} className={`size-3 rounded-full border-2 border-current ${i < filled ? "bg-current" : ""}`}/>
            ))}
          </span>
          {t(level)}
        </span>
      </span>
    </Reveal>
  );
}

export default function TechStack() {
  const t = useTranslations("Skills");
  const locale = useLocale();
  return (
    <div id="top">
      <header className="bg-navy text-white">
        <div className="wrap pt-6 pb-16 md:pb-22">
          <Nav/>
          <h1 className="display mt-16 text-[clamp(56px,11vw,168px)] leading-none md:mt-24">{t("title")}</h1>
          <p className="mt-7 max-w-[26em] text-[21px]">{t("pageNote")}</p>
        </div>
      </header>
      <main className="wrap pt-5 md:pt-10">
        {Object.entries(skills).map(([group, items]) => (
          <section key={group} className={`mb-5 rounded-[28px] px-6 py-12 md:mb-8 md:px-14 md:py-16 ${PANELS[group]}`}>
            <h2 className="display mb-10 text-[clamp(40px,5.4vw,80px)] md:mb-14">{t(group)}</h2>
            <ul className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
              {items.map((skill, i) => <Skill key={skill.name} {...skill} delay={(i % 3) * 90}/>)}
            </ul>
          </section>
        ))}
        <Link href={`/${locale}`} className="link mt-8 inline-block py-2.5 text-xl font-bold">{t("home")}</Link>
      </main>
      <Contact/>
    </div>
  );
}
