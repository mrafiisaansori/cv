"use client";

import { Check, Download, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import MagneticButton from "./MagneticButton";
import ScrollReveal from "./ScrollReveal";
import SectionBackdrop from "./SectionBackdrop";
import SectionHeading from "./SectionHeading";
import Counter from "./Counter";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";

const techCount = skillCategories.reduce((total, category) => total + category.skills.length, 0);

export default function AboutSection() {
  const { t, language } = useLanguage();

  const stats = [
    { value: 8, label: language === "id" ? "Tahun Pengalaman" : "Years of experience" },
    { value: projects.length, label: language === "id" ? "Project Selesai" : "Projects delivered" },
    { value: techCount, label: language === "id" ? "Teknologi Dikuasai" : "Skills & tools" }
  ];

  const contacts = [
    { label: language === "id" ? "Lokasi" : "Location", value: profile.location, Icon: MapPin },
    { label: t.contact.email, value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: "WhatsApp", value: t.contact.whatsapp, href: profile.whatsapp, Icon: MessageCircle },
    { label: "LinkedIn", value: "linkedin.com/in/rafiisa", href: profile.linkedin, Icon: Linkedin }
  ];

  return (
    <section id="about" className="relative isolate py-16 sm:py-20">
      <SectionBackdrop variant="about" />
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading label={t.about.eyebrow} title={t.about.title} />
            <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-7 text-soft">
              {t.about.paragraphs.map((paragraph, i) => (
                <ScrollReveal key={paragraph} delay={0.14 + i * 0.08}>
                  <p>{paragraph}</p>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal delay={0.3}>
            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {t.about.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-ink">
                  <Check size={16} strokeWidth={1.5} className="flex-none text-brandHi" />
                  {item}
                </li>
              ))}
            </ul>
            </ScrollReveal>
            <ScrollReveal delay={0.38} className="mt-9">
              <MagneticButton href={profile.cvUrl} download="Muhammad-Rafi-Isa-Ansori-CV.pdf">
                {t.hero.downloadCv} <Download size={16} strokeWidth={1.5} />
              </MagneticButton>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08} className="self-start">
            <div className="rounded-2xl border border-line bg-surface p-2">
              {contacts.map(({ label, value, href, Icon }) => {
                const body = (
                  <>
                    <Icon size={20} strokeWidth={1.5} className="mt-0.5 flex-none text-brandHi" />
                    <span className="min-w-0">
                      <span className="block text-[13px] text-mute">{label}</span>
                      <span className="mt-0.5 block break-words text-[15px] text-ink">{value}</span>
                    </span>
                  </>
                );
                const cls = "flex gap-4 rounded-xl px-4 py-4";
                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className={`${cls} transition-[background-color,transform] duration-200 hover:translate-x-0.5 hover:bg-raised`}
                  >
                    {body}
                  </a>
                ) : (
                  <div key={label} className={cls}>
                    {body}
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-14 grid divide-y divide-line rounded-2xl border border-line bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-6">
              <p className="font-mono text-4xl tabular-nums text-ink">
                <Counter to={stat.value} suffix="+" />
              </p>
              <p className="mt-2 text-[13px] text-soft">{stat.label}</p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
