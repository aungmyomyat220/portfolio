import Image from "next/image";
import {useTranslations} from "next-intl";
import BayDinBoard from "@/components/bay-din-board";
import Reveal from "@/components/reveal";
import SectionTitle from "@/components/section-title";

const COVER = "overflow-hidden rounded-[10px] transition-transform duration-350 ease-out-soft motion-safe:group-hover:-translate-y-2";
const HALF_COVER = `${COVER} h-[450px] md:h-auto lg:h-[clamp(390px,36.6vw,530px)]`;
const BLOG_LINES = ["w-[92%]", "w-full", "w-[78%]", "w-[96%]"];

function ProjectLink({href, children}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-block py-2.5 font-bold">
      {children}
    </a>
  );
}

function CloudAcademy({t}) {
  const alt = t("cloudAcademyImage");
  return (
    <article className="group mb-18">
      <div className={`${COVER} bg-amber px-[clamp(20px,6vw,88px)] pt-[clamp(20px,6vw,88px)]`}>
        <Reveal move="lift">
          <Image
            src="/image/cloud-academy-desktop.webp" alt={alt} width={2880} height={1500}
            sizes="(min-width: 1440px) 1184px, 85vw"
            className="hidden w-full rounded-t-[10px] md:block"
          />
          <Image
            src="/image/cloud-academy-phone.webp" alt={alt} width={1000} height={1560}
            sizes="85vw"
            className="w-full rounded-t-[10px] md:hidden"
          />
        </Reveal>
      </div>
      <div className="mt-[22px] flex flex-wrap justify-between gap-x-12 gap-y-2">
        <h3 className="text-[28px] leading-tight font-bold tracking-[-.02em]">Cloud Academy</h3>
        <div className="basis-[620px]">
          <p className="text-muted">{t("cloudAcademy")}</p>
          <ProjectLink href="https://aws-academy-rho.vercel.app/#exam">{t("openCloudAcademy")}</ProjectLink>
        </div>
      </div>
    </article>
  );
}

function SmallProject({title, text, href, linkText, cover}) {
  return (
    <article className="group">
      {cover}
      <h3 className="mt-[22px] mb-1 text-[28px] leading-tight font-bold tracking-[-.02em]">{title}</h3>
      <p className="text-muted">{text}</p>
      <ProjectLink href={href}>{linkText}</ProjectLink>
    </article>
  );
}

function BayDinCover() {
  return (
    <div aria-hidden="true" className={`${HALF_COVER} bg-maroon p-[clamp(20px,2.8vw,40px)] font-myanmar text-peach`}>
      <div className="text-[34px] leading-[1.7] font-extrabold whitespace-nowrap md:text-[clamp(34px,4.4vw,64px)]">
        လက်ထောက်ဗေဒင်
      </div>
      <BayDinBoard/>
    </div>
  );
}

function BlogCover() {
  return (
    <div aria-hidden="true" className={`${HALF_COVER} flex flex-col gap-[22px] bg-sky p-[clamp(24px,2.8vw,40px)] text-night`}>
      <div className="display -ml-2 mb-3.5 text-[clamp(110px,12vw,176px)]">Aa</div>
      {BLOG_LINES.map((width, i) => (
        <Reveal key={width} move="wipe" delay={i * 260} className={`h-4 shrink-0 bg-night ${width}`}/>
      ))}
      <div className="flex h-4 shrink-0 items-center gap-2">
        <Reveal move="wipe" delay={BLOG_LINES.length * 260} className="h-4 w-[41%] bg-night"/>
        <div className="caret h-10 w-[5px] bg-navy"/>
      </div>
    </div>
  );
}

export default function Work() {
  const t = useTranslations("Work");
  return (
    <section id="work" className="wrap pt-22 md:pt-28">
      <SectionTitle className="mb-12">{t("title")}</SectionTitle>
      <CloudAcademy t={t}/>
      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
        <SmallProject
          title="Lat Htauk Bay Din" text={t("bayDin")} cover={<BayDinCover/>}
          href="https://bay-din-app-two.vercel.app" linkText={t("openBayDin")}
        />
        <SmallProject
          title="My Blog" text={t("blog")} cover={<BlogCover/>}
          href="https://myblog-two-lake.vercel.app" linkText={t("openBlog")}
        />
      </div>
    </section>
  );
}
