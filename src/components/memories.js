import Image from "next/image";
import {useLocale, useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";
import TimelineStep from "@/components/timeline-step";
import steps from "@/data/memories.json"; // oldest first

const HEIGHT = 100; // px, the tallest a photo gets
const TILTS = [-2, 1.5, -1]; // degrees

/** Small old prints on a timeline. Each is as wide as its shape needs, so nothing is cropped. */
export default function Memories() {
  const t = useTranslations("Memories");
  const locale = useLocale();
  return (
    <section id="memories" className="wrap pt-20 md:pt-28">
      <SectionTitle className="mb-8 md:mb-10">{t("title")}</SectionTitle>
      <ol>
        {steps.map(({step, photos}, i) => (
          <TimelineStep
            key={step} current={i === steps.length - 1} className="pb-7"
            label={<span className="font-handwritten text-[22px] leading-none">{t(step)}</span>}
          >
            <div className="flex items-start gap-2.5 max-md:mt-2.5 md:gap-4">
              {photos.map(({src, width, height, alt}, n) => {
                const shape = width / height;
                return (
                  <div
                    key={src} className="print min-w-0"
                    style={{"--tilt": `${TILTS[n % TILTS.length]}deg`, flex: `${shape} 1 0`, maxWidth: Math.round(shape * HEIGHT)}}
                  >
                    <Image src={src} alt={alt[locale]} width={width} height={height} sizes="280px" className="h-auto w-full"/>
                  </div>
                );
              })}
            </div>
          </TimelineStep>
        ))}
      </ol>
    </section>
  );
}
