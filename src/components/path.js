import {useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";

const STEPS = ["developer", "qa", "student"];

export default function Path() {
  const t = useTranslations("Path");
  return (
    <section id="path" className="wrap pt-22 md:pt-32">
      <SectionTitle className="mb-8 md:mb-10">{t("title")}</SectionTitle>
      <ol>
        {STEPS.map((key) => (
          <li key={key} className="grid gap-x-10 gap-y-1 border-t border-line py-7 md:grid-cols-[1fr_3fr]">
            <p className="text-muted">{t(`${key}.years`)}</p>
            <div>
              <h3 className="text-2xl leading-tight font-bold tracking-[-.02em]">{t(`${key}.role`)}</h3>
              <p className="mt-1 font-semibold">{t(`${key}.place`)}</p>
              <p className="mt-2 text-muted">{t(`${key}.text`)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
