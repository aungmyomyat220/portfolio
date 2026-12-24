import Link from "next/link";
import {useLocale, useTranslations} from "next-intl";
import BallPit from "@/components/ball-pit";
import SectionTitle from "@/components/section-title";

export default function Skills() {
  const t = useTranslations("Skills");
  const locale = useLocale();
  return (
    <section id="skills" className="mt-22 bg-navy pt-22 text-white md:mt-36 md:pt-28">
      <div className="wrap">
        <SectionTitle className="mb-6">{t("title")}</SectionTitle>
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <p className="max-w-[32em] text-[21px]">{t("note")}</p>
          <Link
            href={`/${locale}/techstack`}
            className="inline-flex min-h-[60px] items-center rounded-md bg-orange px-[30px] text-[19px] font-bold text-night transition-transform active:scale-96"
          >
            {t("all")}
          </Link>
        </div>
      </div>
      <BallPit/>
    </section>
  );
}
