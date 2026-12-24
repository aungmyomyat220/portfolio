import {useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";
import TimelineStep from "@/components/timeline-step";

const STEPS = ["engineer", "developer", "qa", "student"];

export default function Timeline() {
  const t = useTranslations("Timeline");
  return (
    <section id="timeline" className="wrap pt-20 md:pt-28">
      <SectionTitle className="mb-8 md:mb-10">{t("title")}</SectionTitle>
      <ol>
        {STEPS.map((key, i) => (
          <TimelineStep key={key} current={i === 0} label={t(`${key}.years`)} className="pb-10">
            <div>
              <h3 className="text-xl leading-snug font-semibold">{t(`${key}.role`)}</h3>
              <p className="font-medium">{t(`${key}.place`)}</p>
              {t.has(`${key}.text`) && <p className="mt-1.5 text-muted">{t(`${key}.text`)}</p>}
            </div>
          </TimelineStep>
        ))}
      </ol>
    </section>
  );
}
