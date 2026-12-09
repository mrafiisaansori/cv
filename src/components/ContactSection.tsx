"use client";

import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { useLanguage } from "./LanguageProvider";
import MagneticButton from "./MagneticButton";
import ScrollReveal from "./ScrollReveal";

export default function ContactSection() {
  const { t, language } = useLanguage();

  const contacts = [
    { label: t.contact.email, value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: "LinkedIn", value: "linkedin.com/in/rafiisa", href: profile.linkedin, Icon: Linkedin },
    { label: "WhatsApp", value: t.contact.whatsapp, href: profile.whatsapp, Icon: MessageCircle }
  ];

  if (profile.github && profile.github !== "#") {
    contacts.push({ label: "GitHub", value: profile.github.replace(/^https?:\/\//, ""), href: profile.github, Icon: Github });
  }

  return (
    <section id="contact" className="relative isolate overflow-hidden pb-48 pt-12 sm:pb-56 sm:pt-16">
      <Image src="/images/city-night.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-bottom opacity-90 [mask-image:linear-gradient(to_bottom,transparent,#000_45%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bg via-bg/40 to-transparent" />
      <Image src="/images/circuit.svg" alt="" width={1600} height={900} unoptimized className="absolute left-0 top-0 -z-10 h-full w-3/5 object-cover opacity-30 [mask-image:linear-gradient(to_right,#000,transparent)]" />

      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <p className="font-mono text-[13px] text-brandHi">{t.sections.contactEyebrow}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.07}>
            <h2 className="mt-3 text-[1.75rem] font-medium leading-[1.2] tracking-tight text-ink sm:text-4xl">{t.sections.contactTitle}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.16} className="mt-8">
            <MagneticButton href={`mailto:${profile.email}`}>
              {language === "id" ? "Kirim Email" : "Send Email"} <Mail size={16} strokeWidth={1.5} />
            </MagneticButton>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map(({ label, value, href, Icon }, index) => (
            <ScrollReveal key={label} delay={0.2 + index * 0.08}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="lift group flex items-center gap-4 rounded-2xl border border-line bg-bg/70 p-5"
              >
                <Icon size={22} strokeWidth={1.5} className="flex-none text-brandHi" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] text-mute">{label}</span>
                  <span className="mt-0.5 block break-words text-[15px] text-ink">{value}</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.5} className="flex-none text-mute transition-colors duration-200 group-hover:text-brandHi" />
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
