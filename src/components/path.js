import {useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";

const STEPS = ["developer", "qa", "student"];

export default function Path() {
  const t = useTranslations("Path");
  return (
    <section id="path" className="wrap pt-20 md:pt-28">
      <SectionTitle className="mb-6 md:mb-8">{t("title")}</SectionTitle>
      <ol>
        {STEPS.map((key) => (
          <li key={key} className="grid gap-x-10 gap-y-1 border-t border-line py-6 md:grid-cols-[1fr_3fr]">
            <p className="text-muted">{t(`${key}.years`)}</p>
            <div>
              <h3 className="text-xl leading-snug font-semibold">{t(`${key}.role`)}</h3>
              <p className="font-medium">{t(`${key}.place`)}</p>
              <p className="mt-1.5 text-muted">{t(`${key}.text`)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
