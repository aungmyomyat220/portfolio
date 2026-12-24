import {useTranslations} from "next-intl";
import {CV, GITHUB, LINKEDIN} from "@/data/links";

export default function Footer() {
  const t = useTranslations("Footer");
  const links = [["GitHub", GITHUB], ["LinkedIn", LINKEDIN], [t("cv"), CV]];
  return (
    <footer className="wrap pt-20 pb-8 md:pt-28">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line pt-6 text-base">
        <span className="text-muted">© {new Date().getFullYear()} Aung Myo Myat</span>
        <div className="flex flex-wrap gap-x-7 font-medium">
          {links.map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="link py-2.5">{label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
