"use client";
import {useState} from "react";
import {usePathname} from "next/navigation";
import {useLocale, useTranslations} from "next-intl";

const LINKS = [["work", "#work"], ["path", "#path"], ["skills", "/techstack"], ["contact", "#contact"]];

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("Theme", dark ? "dark" : "light");
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

export default function Nav() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const other = locale === "en" ? "jp" : "en";

  return (
    <nav aria-label={t("label")} className="flex flex-wrap items-center gap-x-4 gap-y-3 font-semibold md:gap-x-7">
      <a href={`/${locale}#top`} className="mr-auto py-2.5 text-xl">{t("name")}</a>
      <div
        id="nav-links"
        className={`${open ? "flex" : "hidden"} order-last basis-full flex-col text-2xl md:order-none md:flex md:basis-auto md:flex-row md:gap-7 md:text-lg`}
      >
        {LINKS.map(([id, to]) => (
          <a key={id} href={`/${locale}${to}`} onClick={() => setOpen(false)} className="link py-3 md:py-2.5">{t(id)}</a>
        ))}
      </div>
      {/* A full page load, because React would drop the theme class from <html> on a client-side switch. */}
      <a href={pathname.replace(`/${locale}`, `/${other}`)} hrefLang={other === "jp" ? "ja" : "en"} lang={other === "jp" ? "ja" : "en"} className="flex min-h-11 items-center">
        {t("otherLanguage")}
      </a>
      <button type="button" onClick={toggleTheme} aria-label={t("theme")} className="flex size-11 items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
          <circle cx="11" cy="11" r="9" fill="none" stroke="currentColor" strokeWidth="2"/>
          <path d="M11 2a9 9 0 0 1 0 18z" fill="currentColor"/>
        </svg>
      </button>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="nav-links"
        className="min-h-11 md:hidden"
      >
        {t("menu")}
      </button>
    </nav>
  );
}
