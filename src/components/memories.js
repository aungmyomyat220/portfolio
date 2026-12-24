import Image from "next/image";
import {useLocale, useTranslations} from "next-intl";
import SectionTitle from "@/components/section-title";
import memories from "@/data/memories.json";

// The pictures are placeholders. Put photos in public/image/memories and name them in memories.json.
export default function Memories() {
  const t = useTranslations("Memories");
  const locale = useLocale();
  return (
    <section id="memories" className="wrap pt-20 md:pt-28">
      <SectionTitle className="mb-8 md:mb-10">{t("title")}</SectionTitle>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {memories.map((photo, i) => (
          <li key={photo.src} className={i === 0 ? "col-span-2 row-span-2" : i === memories.length - 1 ? "max-md:col-span-2" : ""}>
            <Image
              src={photo.src} alt={photo[locale]} width={1200} height={900}
              sizes={i === 0 ? "(min-width: 768px) 740px, 95vw" : "(min-width: 768px) 365px, 48vw"}
              className="size-full rounded-xl object-cover"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
