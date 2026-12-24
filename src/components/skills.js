import Link from "next/link";
import {useLocale, useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";
import SkillGroups from "@/components/skill-groups";

export default function Skills() {
  const t = useTranslations("Skills");
  const locale = useLocale();
  return (
    <section id="skills" className="wrap pt-20 md:pt-28">
      <SectionTitle className="mb-6 md:mb-8">{t("title")}</SectionTitle>
      <SkillGroups heading="h3"/>
      <Link href={`/${locale}/techstack`} className="link inline-block py-2.5 font-semibold">{t("all")}</Link>
    </section>
  );
}
