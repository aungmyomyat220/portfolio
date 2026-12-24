import Link from "next/link";
import {useLocale, useTranslations} from "next-intl";
import {getTranslations} from "next-intl/server";
import Contact from "@/components/contact";
import Nav from "@/components/nav";
import TechLogo from "@/components/tech-logo";
import skills from "@/data/skills.json";

const LEVELS = ["basic", "intermediate", "advanced"];

export async function generateMetadata({params}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "Meta"});
  return {title: t("techTitle"), description: t("techDescription")};
}

function Skill({name, icon, level}) {
  const t = useTranslations("Skills");
  const filled = LEVELS.indexOf(level) + 1;
  return (
    <li className="flex items-center gap-4">
      <TechLogo icon={icon}/>
      <span>
        <span className="block text-xl leading-tight font-bold">{name}</span>
        <span className="mt-1 flex items-center gap-2 text-base text-muted">
          <span aria-hidden="true" className="flex gap-1 text-now">
            {LEVELS.map((step, i) => (
              <span key={step} className={`size-2.5 rounded-full border-[1.5px] border-current ${i < filled ? "bg-current" : ""}`}/>
            ))}
          </span>
          {t(level)}
        </span>
      </span>
    </li>
  );
}

export default function TechStack() {
  const t = useTranslations("Skills");
  const locale = useLocale();
  return (
    <div id="top">
      <header className="bg-navy text-white">
        <div className="wrap pt-6 pb-14 md:pb-18">
          <Nav/>
          <h1 className="display mt-14 text-[clamp(44px,6.6vw,92px)] md:mt-18">{t("title")}</h1>
          <p className="mt-5 max-w-[32em] text-xl">{t("pageNote")}</p>
        </div>
      </header>
      <main className="wrap pt-6 md:pt-10">
        {Object.entries(skills).map(([group, items]) => (
          <section key={group} className="grid gap-x-10 gap-y-7 border-b border-line py-10 md:grid-cols-[1fr_3fr] md:py-14">
            <h2 className="text-[32px] leading-tight font-bold tracking-[-.03em]">{t(group)}</h2>
            <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((skill) => <Skill key={skill.name} {...skill}/>)}
            </ul>
          </section>
        ))}
        <Link href={`/${locale}`} className="link mt-8 inline-block py-2.5 font-bold">{t("home")}</Link>
      </main>
      <Contact/>
    </div>
  );
}
