import {useTranslations} from "next-intl";
import TechLogo from "@/components/tech-logo";
import skills from "@/data/skills.json";

const LEVELS = ["basic", "intermediate", "advanced"];

function Level({level, label}) {
  const filled = LEVELS.indexOf(level) + 1;
  return (
    <span className="flex items-center gap-2 text-[15px] text-muted">
      <span aria-hidden="true" className="flex gap-1 text-accent max-sm:hidden">
        {LEVELS.map((step, i) => (
          <span key={step} className={`size-2 rounded-full border border-current ${i < filled ? "bg-current" : ""}`}/>
        ))}
      </span>
      {label}
    </span>
  );
}

/** Every skill, in the groups of the old site. */
export default function SkillGroups({heading: Heading, showLevels = false}) {
  const t = useTranslations("Skills");
  return Object.entries(skills).map(([group, items]) => (
    <div key={group} className="grid gap-x-10 gap-y-5 border-t border-line py-7 md:grid-cols-[1fr_3fr]">
      <Heading className="text-xl leading-10 font-semibold">{t(group)}</Heading>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
        {items.map(({name, icon, level}) => (
          <li key={name} className="flex items-center gap-3">
            <TechLogo icon={icon}/>
            <span className="leading-snug">
              <span className="block font-medium">{name}</span>
              {showLevels && <Level level={level} label={t(level)}/>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  ));
}
