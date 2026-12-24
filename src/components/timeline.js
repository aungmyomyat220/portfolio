import {useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";

const STEPS = ["engineer", "developer", "qa", "student"];

export default function Timeline() {
  const t = useTranslations("Timeline");
  return (
    <section id="timeline" className="wrap pt-20 md:pt-28">
      <SectionTitle className="mb-8 md:mb-10">{t("title")}</SectionTitle>
      <ol>
        {STEPS.map((key) => (
          <li key={key} className="group relative grid gap-x-16 pb-10 pl-9 last:pb-0 md:grid-cols-[150px_1fr] md:pl-0">
            <p className="font-medium text-accent">{t(`${key}.years`)}</p>
            <div>
              <h3 className="text-xl leading-snug font-semibold">{t(`${key}.role`)}</h3>
              <p className="font-medium">{t(`${key}.place`)}</p>
              {t.has(`${key}.text`) && <p className="mt-1.5 text-muted">{t(`${key}.text`)}</p>}
            </div>
            {/* The line and its dots */}
            <span aria-hidden="true" className="absolute top-3 -bottom-3 left-[7px] w-0.5 bg-line group-last:hidden md:left-[181px]"/>
            <span aria-hidden="true" className="absolute top-1.5 left-0 size-4 rounded-full border-2 border-accent bg-paper group-first:bg-accent md:left-[174px]"/>
          </li>
        ))}
      </ol>
    </section>
  );
}
