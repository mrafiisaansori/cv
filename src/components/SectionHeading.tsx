import type { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";

export default function SectionHeading({
  label,
  title,
  children,
  className = ""
}: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <ScrollReveal>
        <p className="font-mono text-[13px] text-brandHi">{label}</p>
      </ScrollReveal>
      <ScrollReveal delay={0.07}>
        <h2 className="mt-3 max-w-3xl text-[1.75rem] font-medium leading-[1.2] tracking-tight text-ink sm:text-4xl">{title}</h2>
      </ScrollReveal>
      {children}
    </div>
  );
}
