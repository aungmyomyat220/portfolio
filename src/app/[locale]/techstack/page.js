import Link from "next/link";
import {useLocale, useTranslations} from "next-intl";
import {getTranslations} from "next-intl/server";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import SkillGroups from "@/components/skill-groups";

export async function generateMetadata({params}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "Meta"});
  return {title: t("techTitle"), description: t("techDescription")};
}

export default function TechStack() {
  const t = useTranslations("Skills");
  const locale = useLocale();
  return (
    <div id="top">
      <header>
        <div className="wrap pt-5">
          <Nav/>
          <h1 className="display mt-10 text-[clamp(34px,4.5vw,54px)] md:mt-14">{t("title")}</h1>
          <p className="mt-3 max-w-[34em] text-lg text-muted">{t("pageNote")}</p>
        </div>
      </header>
      <main className="wrap pt-8 md:pt-10 [&>div:first-child]:border-t-0">
        <SkillGroups heading="h2" showLevels/>
        <Link href={`/${locale}`} className="link mt-2 inline-block py-2.5 font-semibold">{t("home")}</Link>
      </main>
      <Footer/>
    </div>
  );
}
