import Image from "next/image";
import {useLocale, useTranslations} from "next-intl";
import Reveal from "@/components/reveal";
import SectionTitle from "@/components/section-title";
import rows from "@/data/memories.json"; // oldest first, one list for each row on large screens

const PHONE_HEIGHT = 100; // px, before the photos grow to fill a row
const TILTS = [-3, 1.5, -1, 2.5, -1.5, 3, 1, -2.5, 2, -1.5, 1.5]; // degrees

/** An old photo album. Each photo is as wide as its shape needs, so nothing is cropped. */
export default function Memories() {
  const t = useTranslations("Memories");
  const locale = useLocale();
  let count = 0;
  return (
    <section id="memories" className="wrap pt-20 md:pt-28">
      <SectionTitle className="mb-8 md:mb-10">{t("title")}</SectionTitle>
      <div className="flex flex-wrap gap-x-3.5 gap-y-7 rounded-xl bg-soft px-4 py-9 md:flex-col md:flex-nowrap md:gap-y-12 md:px-12 md:py-16">
        {rows.map((photos) => (
          <div key={photos[0].src} className="contents md:flex md:items-center md:gap-8">
            {photos.map(({src, width, height, [locale]: {caption, alt}}) => {
              const shape = width / height;
              return (
                <Reveal
                  as="figure" key={src} className="print min-w-0"
                  style={{"--tilt": `${TILTS[count++ % TILTS.length]}deg`, flex: `${shape} 1 ${Math.floor(shape * PHONE_HEIGHT)}px`}}
                >
                  <Image
                    src={src} alt={alt} width={width} height={height}
                    sizes={`(min-width: 768px) ${Math.round(shape * 380)}px, 90vw`}
                    className="h-auto w-full"
                  />
                  <figcaption
                    className="py-1 text-center font-handwritten leading-snug whitespace-nowrap md:py-2"
                    style={{"--ems": caption.length * (locale === "jp" ? 1 : 0.5)}}
                  >
                    {caption}
                  </figcaption>
                </Reveal>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
