import Image from "next/image";
import {useLocale, useTranslations} from "next-intl";
import Reveal from "@/components/reveal";
import SectionTitle from "@/components/section-title";
import rows from "@/data/memories.json"; // oldest first, one list for each row on large screens

const PHONE_WIDTH = 25; // % of the album for a square photo, which puts the photos in four even rows
const TILTS = [-3, 1.5, -1, 2.5, -1.5, 3, 1, -2.5, 2, -1.5, 1.5]; // degrees

/** An old photo album. Each photo is as wide as its shape needs, so nothing is cropped. */
export default function Memories() {
  const t = useTranslations("Memories");
  const locale = useLocale();
  let count = 0;
  return (
    <section id="memories" className="wrap pt-20 md:pt-28">
      <SectionTitle className="mb-8 md:mb-10">{t("title")}</SectionTitle>
      <div className="flex flex-wrap gap-x-3 gap-y-6 rounded-xl bg-soft px-4 py-7 md:flex-col md:flex-nowrap md:gap-y-9 md:px-10 md:py-11">
        {rows.map((photos) => (
          <div key={photos[0].src} className="contents md:flex md:items-center md:gap-6">
            {photos.map(({src, width, height, [locale]: {caption, alt}}) => {
              const shape = width / height;
              return (
                <Reveal
                  as="figure" key={src} className="print min-w-0"
                  style={{"--tilt": `${TILTS[count++ % TILTS.length]}deg`, flex: `${shape} 1 ${(shape * PHONE_WIDTH).toFixed(1)}%`}}
                >
                  <Image
                    src={src} alt={alt} width={width} height={height}
                    sizes={`(min-width: 768px) ${Math.round(shape * 240)}px, 60vw`}
                    className="h-auto w-full"
                  />
                  <figcaption
                    className="py-1 text-center font-handwritten leading-snug whitespace-nowrap md:py-1.5"
                    style={{"--ems": caption.length * (locale === "jp" ? 1 : 0.43)}}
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
