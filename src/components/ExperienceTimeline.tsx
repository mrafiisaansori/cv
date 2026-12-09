"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";
import { MapPin } from "lucide-react";
import { useRef } from "react";
import { experiences } from "@/data/experience";
import { useLanguage } from "./LanguageProvider";
import ScrollReveal from "./ScrollReveal";
import SectionBackdrop from "./SectionBackdrop";
import SectionHeading from "./SectionHeading";

export default function ExperienceTimeline() {
  const { language, t } = useLanguage();
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });

  return (
    <section id="experience" className="relative isolate py-16 sm:py-20">
      <SectionBackdrop variant="experience" />
      <div className="wrap">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-16">
          <SectionHeading label={t.sections.experienceEyebrow} title={t.sections.experienceTitle} />
          <ScrollReveal delay={0.14}>
            <p className="max-w-lg text-[15px] leading-7 text-soft">{t.sections.experienceSummary}</p>
          </ScrollReveal>
        </div>

        <ol ref={listRef} className="relative mt-12 space-y-4 pl-6 sm:pl-10">
          <span aria-hidden className="absolute left-0 top-0 h-full w-px bg-line" />
          <motion.span
            aria-hidden
            style={{ scaleY: reduce ? 1 : scrollYProgress }}
            className="absolute left-0 top-0 h-full w-px origin-top bg-brandHi"
          />
          {experiences.map((experience, index) => (
            <ScrollReveal key={`${experience.role}-${experience.company}`} delay={index * 0.05}>
              <li className="relative list-none">
                <span
                  className={`tl-dot absolute -left-[29px] top-7 h-2.5 w-2.5 rounded-full border-2 border-bg sm:-left-[45px] ${
                    index === 0 ? "bg-brandHi" : "bg-[#35527c]"
                  }`}
                />
                <article className="grid gap-6 rounded-2xl border border-line bg-surface p-6 lift md:grid-cols-[220px_1fr] md:gap-10 md:p-8">
                  <div className="font-mono text-[13px] leading-6">
                    <p className="text-ink">{experience.period}</p>
                    {experience.duration && <p className="text-mute">{experience.duration}</p>}
                    {experience.location && (
                      <p className="mt-3 flex items-start gap-1.5 font-sans text-soft">
                        <MapPin size={14} strokeWidth={1.5} className="mt-1 flex-none" />
                        {experience.location[language]}
                      </p>
                    )}
                  </div>

                  <div>
                    <h3 className="text-xl font-medium text-ink">{experience.company}</h3>
                    <p className="mt-1.5 text-[15px] text-brandHi">
                      {experience.role}
                      {experience.type && <span className="text-soft"> · {experience.type}</span>}
                      {experience.workMode && <span className="text-soft"> · {experience.workMode}</span>}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {experience.responsibilities[language].map((item) => (
                        <li key={item} className="flex gap-3 text-[15px] leading-7 text-soft">
                          <span className="mt-3 h-px w-3 flex-none bg-brandHi/70" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
