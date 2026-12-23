import {useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";
import skills from "@/data/skills.json";

const LEVELS = [
  {key: "advanced", type: "display text-[clamp(36px,5.6vw,80px)] leading-[1.12]"},
  {key: "intermediate", type: "text-[clamp(26px,3.1vw,44px)] leading-tight font-semibold tracking-[-.015em]"},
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
