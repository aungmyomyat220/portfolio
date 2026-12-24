import {useTranslations} from "next-intl";
import Reveal from "@/components/reveal";
import SectionTitle from "@/components/section-title";

// Bars share one time line, from 2014 to today.
const STEPS = [
  {key: "student", bar: "left-0 w-[46%] bg-past"},
  {key: "qa", bar: "left-[61.5%] w-[7.7%] bg-orange"},
  {key: "developer", bar: "left-[69.2%] right-0 bg-now"},
];

export default function Path() {
  const t = useTranslations("Path");
  return (
    <section id="path" className="wrap pt-22 md:pt-40">
      <SectionTitle className="mb-14 max-w-[12em]">{t("title")}</SectionTitle>
      {STEPS.map(({key, bar}) => (
        <div key={key} className="mb-13">
          <div className="mb-[18px] flex flex-wrap justify-between gap-x-12 gap-y-1.5">
            <div>
              <h3 className="text-[28px] leading-tight font-bold tracking-[-.02em]">{t(`${key}.role`)}</h3>
              <p className="mt-1 font-semibold">{t(`${key}.place`)}</p>
            </div>
            <p className="basis-[560px] text-muted">{t(`${key}.text`)}</p>
          </div>
          <div aria-hidden="true" className="relative h-[26px]">
            <div className="absolute inset-x-0 top-3 h-0.5 bg-line"/>
            <Reveal move="wipe" className={`absolute inset-y-0 rounded ${bar}`}/>
          </div>
        </div>
      ))}
    </section>
  );
}
