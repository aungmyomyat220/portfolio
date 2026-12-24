"use client";
import {useState} from "react";
import {usePathname} from "next/navigation";
import {useLocale, useTranslations} from "next-intl";

const LINKS = [["work", "#work"], ["timeline", "#timeline"], ["skills", "/techstack"], ["memories", "#memories"]];

function toggleTheme() {
  const light = document.documentElement.classList.toggle("light");
  try {
    localStorage.setItem("Theme", light ? "light" : "dark");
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
    <nav aria-label={t("label")} className="flex flex-wrap items-center gap-x-1 gap-y-3 text-base min-[420px]:gap-x-3 font-medium md:gap-x-8">
      <a href={`/${locale}#top`} className="mr-auto py-2.5 font-semibold min-[420px]:text-lg">{t("name")}</a>
      <div
        id="nav-links"
        className={`${open ? "flex" : "hidden"} order-last basis-full flex-col text-xl md:order-none md:flex md:basis-auto md:flex-row md:gap-8 md:text-base`}
      >
        {LINKS.map(([id, to]) => (
          <a key={id} href={`/${locale}${to}`} onClick={() => setOpen(false)} className="py-3 decoration-1 underline-offset-6 hover:underline md:py-2.5">{t(id)}</a>
        ))}
      </div>
      {/* A full page load, because React would drop the theme class from <html> on a client-side switch. */}
      <a href={pathname.replace(`/${locale}`, `/${other}`)} hrefLang={other === "jp" ? "ja" : "en"} lang={other === "jp" ? "ja" : "en"} className="flex min-h-11 items-center">
        {t("otherLanguage")}
      </a>
      <button type="button" onClick={toggleTheme} aria-label={t("theme")} className="flex size-11 items-center justify-center">
        <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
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
