"use client";

import { education } from "@/data/education";
import { useLanguage } from "./LanguageProvider";
import ScrollReveal from "./ScrollReveal";

export default function EducationSection() {
  const { t } = useLanguage();

  return (
    <section id="education" className="pb-16 sm:pb-20">
      <div className="wrap">
        <ScrollReveal className="grid gap-4 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
          <div>
            <p className="font-mono text-[13px] text-brandHi">{t.sections.educationEyebrow}</p>
            <h2 className="mt-3 text-2xl font-medium text-ink sm:text-3xl">{education.institution}</h2>
            <p className="mt-2 text-[15px] text-soft">{education.degree}</p>
          </div>
          <p className="font-mono text-sm text-mute">{education.period}</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
