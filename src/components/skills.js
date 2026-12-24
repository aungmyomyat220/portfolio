import {useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";
import skills from "@/data/skills.json";

const LEVELS = [
  {key: "advanced", type: "display text-[clamp(32px,4.6vw,64px)] leading-[1.15]"},
  {key: "intermediate", type: "text-[clamp(24px,2.7vw,38px)] leading-snug font-medium tracking-[-.02em]"},
  {key: "basic", type: "text-2xl"},
];

export default function Skills() {
  const t = useTranslations("Skills");
  return (
    <section id="skills" className="wrap pt-22 md:pt-30">
      <SectionTitle className="mb-4">{t("title")}</SectionTitle>
      <p className="mb-12 text-[21px] text-muted">{t("note")}</p>
      {LEVELS.map(({key, type}) => (
        <div key={key} className="mb-10 last:mb-0">
          <h3 className="mb-2.5 font-bold">{t(key)}</h3>
          <p className={type}>{skills[key].join(", ")}</p>
        </div>
      ))}
    </section>
  );
}
