import Image from "next/image";
import {useLocale, useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";
import rows from "@/data/memories.json"; // oldest first, one list for each row on large screens

const PHONE_HEIGHT = 115; // px, before the photos grow to fill a row

/** Each photo is as wide as its shape needs, so a row shares one height and nothing is cropped. */
export default function Memories() {
  const t = useTranslations("Memories");
  const locale = useLocale();
  return (
    <section id="memories" className="wrap pt-20 md:pt-28">
      <SectionTitle className="mb-8 md:mb-10">{t("title")}</SectionTitle>
      <div className="flex flex-wrap gap-3 md:flex-col md:flex-nowrap md:gap-4">
        {rows.map((photos) => (
          <div key={photos[0].src} className="contents md:flex md:gap-4">
            {photos.map(({src, width, height, ...alt}) => {
              const shape = width / height;
              return (
                <Image
                  key={src} src={src} alt={alt[locale]} width={width} height={height}
                  sizes={`(min-width: 768px) ${Math.round(shape * 420)}px, 95vw`}
                  className="h-auto min-w-0 rounded-lg md:rounded-xl"
                  style={{flex: `${shape} 1 ${Math.floor(shape * PHONE_HEIGHT)}px`, aspectRatio: shape}}
                />
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
