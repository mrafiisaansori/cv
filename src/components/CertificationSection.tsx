"use client";

import { ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";
import MagneticButton from "./MagneticButton";
import { useLanguage } from "./LanguageProvider";
import ScrollReveal from "./ScrollReveal";
import SectionBackdrop from "./SectionBackdrop";
import SectionHeading from "./SectionHeading";

export default function CertificationSection() {
  const { t } = useLanguage();

  return (
    <section id="certification" className="relative isolate py-16 sm:py-20">
      <SectionBackdrop variant="certification" />
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading label={t.sections.certificationEyebrow} title={t.sections.certificationTitle} />
          <ScrollReveal delay={0.14}>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-soft">{t.sections.certificationText}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.22} className="mt-8">
            <MagneticButton href={profile.certificationUrl} target="_blank" variant="secondary">
              {t.sections.certificationButton} <ExternalLink size={15} strokeWidth={1.5} />
            </MagneticButton>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.08} className="divide-y divide-line self-start rounded-2xl border border-line bg-surface">
          {profile.certifications.map((certification) => (
            <a
              key={`${certification.issuer}-${certification.title}`}
              href={certification.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-3 px-6 py-5 transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl hover:bg-raised sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <span className="min-w-0">
                <span className="block text-[15px] leading-6 text-ink">{certification.title}</span>
                <span className="mt-1 block font-mono text-xs text-mute">
                  {certification.issuer} · {certification.year}
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-2 text-sm text-brandHi">
                {t.sections.certificateButton}
                <ExternalLink size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
