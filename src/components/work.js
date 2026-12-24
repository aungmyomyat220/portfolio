import Image from "next/image";
import {useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";

const TOOLS = ["Next.js", "TypeScript", "Postgres"];

export default function Work() {
  const t = useTranslations("Work");
  return (
    <section id="work" className="wrap pt-18 md:pt-24">
      <SectionTitle className="mb-8 md:mb-10">{t("title")}</SectionTitle>
      <article className="grid items-center gap-x-14 gap-y-6 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.15fr_1fr]">
        <div className="aspect-[16/10] overflow-hidden rounded-xl bg-soft pt-[7%] pl-[7%]">
          <Image
            src="/image/cloud-academy-desktop.webp" alt={t("cloudAcademyImage")} width={2880} height={1500}
            sizes="(min-width: 768px) 900px, 140vw"
            className="size-full rounded-tl-lg object-cover object-left-top"
          />
        </div>
        <div>
          <h3 className="text-2xl leading-snug font-semibold tracking-[-.015em]">Cloud Academy</h3>
          <p className="mt-3 text-pretty text-muted">{t("cloudAcademy")}</p>
          <ul className="mt-5 flex flex-wrap gap-2 text-[15px]">
            {TOOLS.map((tool) => <li key={tool} className="rounded-md border border-line px-3 py-0.5 text-muted">{tool}</li>)}
          </ul>
          <a
            href="https://aws-academy-rho.vercel.app/#exam" target="_blank" rel="noopener noreferrer"
            className="link mt-4 inline-block py-2.5 font-semibold"
          >
            {t("openCloudAcademy")}
          </a>
        </div>
      </article>
    </section>
  );
}
