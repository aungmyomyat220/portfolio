import {useTranslations} from "next-intl";
import ContactForm from "@/components/contact-form";
import SectionTitle from "@/components/section-title";

const CV = "https://drive.google.com/file/d/1GCx00ooykx07UB3G2Gh8IrWF90owbMTD/view?usp=sharing";

export default function Contact() {
  const t = useTranslations("Contact");
  const links = [
    ["GitHub", "https://github.com/aungmyomyat220"],
    ["LinkedIn", "https://www.linkedin.com/in/aung-myo-myat-33b4941a4/"],
    [t("cv"), CV],
  ];

  return (
    <footer id="contact" className="mt-40 bg-navy text-white">
      <div className="wrap pt-22 pb-9 md:pt-28">
        <div className="grid gap-x-20 gap-y-14 lg:grid-cols-2">
          <div>
            <SectionTitle size="medium" className="mb-7">{t("title")}</SectionTitle>
            <p className="mb-6 text-[21px]">{t("text")}</p>
            <div className="flex flex-wrap gap-x-7 gap-y-1 font-bold">
              {links.map(([label, href]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="link py-2.5">{label}</a>
              ))}
            </div>
          </div>
          <ContactForm/>
        </div>
        <div className="mt-22 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <span>© {new Date().getFullYear()} Aung Myo Myat</span>
          <a href="#top" className="link py-2.5">{t("top")}</a>
        </div>
      </div>
    </footer>
  );
}
