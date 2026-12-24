import {Caveat, Figtree, Klee_One, Noto_Sans_JP, Noto_Sans_Myanmar} from "next/font/google";
import {notFound} from "next/navigation";
import {NextIntlClientProvider} from "next-intl";
import {getTranslations} from "next-intl/server";
import "./globals.css";

const figtree = Figtree({subsets: ["latin"], variable: "--font-figtree"});
const handwriting = Caveat({subsets: ["latin"], preload: false, variable: "--font-hand"});
const japaneseHandwriting = Klee_One({preload: false, weight: "600", variable: "--font-hand-jp"});
const japanese = Noto_Sans_JP({preload: false, variable: "--font-jp"});
const myanmar = Noto_Sans_Myanmar({preload: false, weight: ["400", "800"], variable: "--font-mm"});

// Runs before the first paint, so a saved light theme does not flash navy.
const applySavedTheme = `try{if(localStorage.getItem("Theme")==="light")document.documentElement.classList.add("light")}catch{}`;

export async function generateMetadata({params}) {
  const {locale} = await params;
  if (!["en", "jp"].includes(locale)) return {};
  const t = await getTranslations({locale, namespace: "Meta"});
  return {title: t("title"), description: t("description")};
}

export default async function RootLayout({children, params}) {
  const {locale} = await params;
  if (!["en", "jp"].includes(locale)) notFound();

  return (
    <html
      lang={locale === "jp" ? "ja" : "en"}
      className={`${figtree.variable} ${japanese.variable} ${handwriting.variable} ${japaneseHandwriting.variable} ${myanmar.variable} motion-safe:scroll-smooth`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{__html: applySavedTheme}}/>
      </head>
      <body className="font-sans">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
