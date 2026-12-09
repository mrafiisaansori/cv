"use client";

import { skillCategories } from "@/data/skills";
import { useLanguage } from "./LanguageProvider";
import ScrollReveal from "./ScrollReveal";
import SectionBackdrop from "./SectionBackdrop";
import SectionHeading from "./SectionHeading";

const SHOWN = 5;

// A spec sheet, not a card grid: one row per category, the core skills as plain text.
export default function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative isolate py-16 sm:py-20">
      <SectionBackdrop variant="skills" />
      <div className="wrap">
        <SectionHeading label={t.sections.skillsEyebrow} title={t.sections.skillsTitle} />

        <div className="mt-10 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface/70">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={category.title} delay={Math.min(index, 3) * 0.05}>
              <div className="grid gap-2 px-6 py-5 transition-colors duration-200 hover:bg-raised/60 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
                <h3 className="text-[17px] font-medium text-ink">{category.title}</h3>
                <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[15px] leading-6 text-soft">
                  {category.skills.slice(0, SHOWN).map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                  {category.skills.length > SHOWN && (
                    <li className="font-mono text-xs tabular-nums text-mute">+{category.skills.length - SHOWN}</li>
                  )}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
