import {useTranslations} from "next-intl";
import ContactForm from "@/components/contact-form";
import SectionTitle from "@/components/section-title";
import {CV, GITHUB, LINKEDIN} from "@/data/links";

export default function Contact() {
  const t = useTranslations("Contact");
  const links = [
    ["GitHub", GITHUB],
    ["LinkedIn", LINKEDIN],
    [t("cv"), CV],
  ];

  return (
    <footer id="contact" className="mt-28 md:mt-36 bg-navy text-white">
      <div className="wrap pt-22 pb-9 md:pt-28">
        <div className="grid gap-x-20 gap-y-14 lg:grid-cols-2">
          <div>
            <SectionTitle className="mb-7">{t("title")}</SectionTitle>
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
