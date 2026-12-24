import {Noto_Sans_JP, Noto_Sans_Myanmar, Schibsted_Grotesk} from "next/font/google";
import {notFound} from "next/navigation";
import {NextIntlClientProvider} from "next-intl";
import {getTranslations} from "next-intl/server";
import "./globals.css";

const schibsted = Schibsted_Grotesk({subsets: ["latin"], variable: "--font-schibsted"});
const japanese = Noto_Sans_JP({preload: false, variable: "--font-jp"});
const myanmar = Noto_Sans_Myanmar({preload: false, weight: ["400", "800"], variable: "--font-mm"});

// Runs before the first paint, so a saved dark theme does not flash white.
const applySavedTheme = `try{if(localStorage.getItem("Theme")==="dark")document.documentElement.classList.add("dark")}catch{}`;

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
      className={`${schibsted.variable} ${japanese.variable} ${myanmar.variable} motion-safe:scroll-smooth`}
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
