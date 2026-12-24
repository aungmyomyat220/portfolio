import Link from "next/link";
import {useLocale, useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";
import TechLogo from "@/components/tech-logo";
import skills from "@/data/skills.json";

export default function Skills() {
  const t = useTranslations("Skills");
  const locale = useLocale();
  return (
    <section id="skills" className="wrap pt-22 md:pt-32">
      <SectionTitle className="mb-10 md:mb-12">{t("title")}</SectionTitle>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
        {Object.values(skills).flat().map(({name, icon}) => (
          <li key={name} className="flex items-center gap-3.5 font-semibold"><TechLogo icon={icon}/>{name}</li>
        ))}
      </ul>
      <Link href={`/${locale}/techstack`} className="link mt-8 inline-block py-2.5 font-bold">{t("all")}</Link>
    </section>
  );
}
