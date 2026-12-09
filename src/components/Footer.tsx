"use client";

import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const socials = [
    { href: `mailto:${profile.email}`, Icon: Mail, label: "Email" },
    { href: profile.linkedin, Icon: Linkedin, label: "LinkedIn" },
    { href: profile.whatsapp, Icon: MessageCircle, label: "WhatsApp" },
    ...(profile.github && profile.github !== "#" ? [{ href: profile.github, Icon: Github, label: "GitHub" }] : [])
  ];

  return (
    <footer className="border-t border-line py-8">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="text-sm">
          <p className="font-medium text-ink">{profile.name}</p>
          <p className="mt-1 text-soft">Web Developer &amp; Software Engineer · Malang, Indonesia</p>
        </div>
        <p className="text-[13px] text-mute">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex items-center gap-1">
          {socials.map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={label}
              className="grid h-11 w-11 place-items-center rounded-lg border border-transparent text-soft transition-[color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line hover:text-brandHi"
            >
              <Icon size={18} strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
