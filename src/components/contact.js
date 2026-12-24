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
    <footer id="contact" className="mt-20 bg-navy md:mt-28 text-white">
      <div className="wrap pt-16 pb-7 md:pt-20">
        <div className="grid gap-x-20 gap-y-10 lg:grid-cols-2">
          <div>
            <SectionTitle className="mb-4">{t("title")}</SectionTitle>
            <p className="mb-4 text-lg">{t("text")}</p>
            <div className="flex flex-wrap gap-x-7 gap-y-1 font-medium">
              {links.map(([label, href]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="link py-2.5">{label}</a>
              ))}
            </div>
          </div>
          <ContactForm/>
        </div>
        <div className="mt-14 flex text-base flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <span>© {new Date().getFullYear()} Aung Myo Myat</span>
          <a href="#top" className="link py-2.5">{t("top")}</a>
        </div>
      </div>
    </footer>
  );
}
