import Image from "next/image";
import {useTranslations} from "next-intl";
import BayDinBoard from "@/components/bay-din-board";
import Reveal from "@/components/reveal";
import SectionTitle from "@/components/section-title";

const BLOG_LINES = ["w-[92%]", "w-full", "w-[78%]", "w-[96%]"];

// On large screens the panels stick, so each project slides over the one before it.
function Project({title, text, href, linkText, colors, button, top, children}) {
  return (
    <article className={`mb-6 overflow-hidden rounded-[28px] lg:mb-10 lg:grid lg:h-[640px] lg:grid-cols-[38%_1fr] [@media(min-width:64rem)_and_(min-height:700px)]:sticky ${top} ${colors}`}>
      <div className="flex flex-col items-start p-7 md:p-12">
        <h3 className="display text-[clamp(42px,5vw,72px)]">{title}</h3>
        <p className="mt-5 text-[19px]">{text}</p>
        <a
          href={href} target="_blank" rel="noopener noreferrer"
          className={`mt-7 inline-flex min-h-[60px] items-center rounded-md px-[30px] text-[19px] font-bold transition-transform active:scale-96 lg:mt-auto ${button}`}
        >
          {linkText}
        </a>
      </div>
      {children}
    </article>
  );
}

function CloudAcademyCover({alt}) {
  return (
    <div className="pl-7 md:pl-12 lg:overflow-hidden lg:pt-16 lg:pl-0">
      <Reveal move="lift">
        <Image
          src="/image/cloud-academy-desktop.webp" alt={alt} width={2880} height={1500}
          sizes="(min-width: 1024px) 1100px, 90vw"
          className="hidden w-full rounded-tl-[14px] md:block lg:h-[576px] lg:w-auto lg:max-w-none"
        />
        <Image
          src="/image/cloud-academy-phone.webp" alt={alt} width={1000} height={1560}
          sizes="85vw"
          className="max-h-[420px] w-full rounded-tl-[14px] object-cover object-top md:hidden"
        />
      </Reveal>
    </div>
  );
}

function BayDinCover() {
  return (
    <div aria-hidden="true" className="px-7 pb-8 font-myanmar md:px-12 md:pb-12 lg:self-center lg:py-8 lg:pl-0">
      <div className="text-[clamp(28px,4.4vw,60px)] leading-[1.7] font-extrabold whitespace-nowrap">
        လက်ထောက်ဗေဒင်
      </div>
      <BayDinBoard/>
    </div>
  );
}

function BlogCover() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-[22px] px-7 pb-10 md:px-12 md:pb-14 lg:self-center lg:py-8 lg:pl-0">
      <div className="display -ml-2 mb-3.5 text-[clamp(110px,16vw,232px)]">Aa</div>
      {BLOG_LINES.map((width, i) => (
        <Reveal key={width} move="wipe" delay={i * 260} className={`h-5 shrink-0 bg-night ${width}`}/>
      ))}
      <div className="flex h-5 shrink-0 items-center gap-2">
        <Reveal move="wipe" delay={BLOG_LINES.length * 260} className="h-5 w-[41%] bg-night"/>
        <div className="caret h-10 w-[5px] bg-navy"/>
      </div>
    </div>
  );
}

export default function Work() {
  const t = useTranslations("Work");
  return (
    <section id="work" className="wrap pt-22 md:pt-32">
      <SectionTitle className="mb-10 md:mb-14">{t("title")}</SectionTitle>
      <Project
        title="Cloud Academy" text={t("cloudAcademy")} colors="bg-amber text-night" button="bg-night text-white" top="top-5"
        href="https://aws-academy-rho.vercel.app/#exam" linkText={t("openCloudAcademy")}
      >
        <CloudAcademyCover alt={t("cloudAcademyImage")}/>
      </Project>
      <Project
        title="Lat Htauk Bay Din" text={t("bayDin")} colors="bg-maroon text-peach" button="bg-peach text-maroon" top="top-9"
        href="https://bay-din-app-two.vercel.app" linkText={t("openBayDin")}
      >
        <BayDinCover/>
      </Project>
      <Project
        title="My Blog" text={t("blog")} colors="bg-sky text-night" button="bg-night text-white" top="top-13"
        href="https://myblog-two-lake.vercel.app" linkText={t("openBlog")}
      >
        <BlogCover/>
      </Project>
    </section>
  );
}
