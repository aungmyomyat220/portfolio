import Image from "next/image";
import {useTranslations} from "next-intl";
import BayDinBoard from "@/components/bay-din-board";
import SectionTitle from "@/components/section-title";

const COVER = "aspect-[16/10] overflow-hidden rounded-xl";
const BLOG_LINES = ["w-[92%]", "w-full", "w-[78%]", "w-[41%]"];

function Project({title, text, tools, href, linkText, children}) {
  return (
    <article className="grid items-center gap-x-14 gap-y-6 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.15fr_1fr]">
      {children}
      <div>
        <h3 className="text-2xl leading-snug font-semibold tracking-[-.015em]">{title}</h3>
        <p className="mt-3 text-pretty text-muted">{text}</p>
        <ul className="mt-5 flex flex-wrap gap-2 text-[15px]">
          {tools.map((tool) => <li key={tool} className="rounded-md bg-soft px-3 py-1">{tool}</li>)}
        </ul>
        <a href={href} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block py-2.5 font-semibold">
          {linkText}
        </a>
      </div>
    </article>
  );
}

function CloudAcademyCover({alt}) {
  return (
    <div className={`${COVER} bg-navy pt-[7%] pl-[7%] dark:bg-[#132c66]`}>
      <Image
        src="/image/cloud-academy-desktop.webp" alt={alt} width={2880} height={1500}
        sizes="(min-width: 768px) 900px, 140vw"
        className="size-full rounded-tl-lg object-cover object-left-top"
      />
    </div>
  );
}

function BayDinCover() {
  return (
    <div aria-hidden="true" className={`${COVER} flex flex-col justify-center bg-maroon px-[9%] font-myanmar text-peach`}>
      <div className="text-[clamp(22px,2.8vw,34px)] leading-[1.7] font-extrabold whitespace-nowrap">လက်ထောက်ဗေဒင်</div>
      <BayDinBoard/>
    </div>
  );
}

function BlogCover() {
  return (
    <div aria-hidden="true" className={`${COVER} flex flex-col justify-center gap-3.5 bg-sky px-[12%] text-night`}>
      <div className="mb-1 text-[clamp(64px,8vw,96px)] leading-none font-semibold tracking-[-.03em]">Aa</div>
      {BLOG_LINES.map((width) => <div key={width} className={`h-2.5 rounded-sm bg-night ${width}`}/>)}
    </div>
  );
}

export default function Work() {
  const t = useTranslations("Work");
  return (
    <section id="work" className="wrap pt-18 md:pt-24">
      <SectionTitle className="mb-8 md:mb-10">{t("title")}</SectionTitle>
      <div className="flex flex-col gap-14 md:gap-16">
        <Project
          title="Cloud Academy" text={t("cloudAcademy")} tools={["Next.js", "TypeScript", "Postgres"]}
          href="https://aws-academy-rho.vercel.app/#exam" linkText={t("openCloudAcademy")}
        >
          <CloudAcademyCover alt={t("cloudAcademyImage")}/>
        </Project>
        <Project
          title="Lat Htauk Bay Din" text={t("bayDin")} tools={["Next.js", "Express", "MongoDB"]}
          href="https://bay-din-app-two.vercel.app" linkText={t("openBayDin")}
        >
          <BayDinCover/>
        </Project>
        <Project
          title="My Blog" text={t("blog")} tools={["Next.js", "Express", "MongoDB"]}
          href="https://myblog-two-lake.vercel.app" linkText={t("openBlog")}
        >
          <BlogCover/>
        </Project>
      </div>
    </section>
  );
}
