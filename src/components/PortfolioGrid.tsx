"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { projects, type Project } from "@/data/projects";
import PortfolioCard from "./PortfolioCard";
import ScrollReveal from "./ScrollReveal";
import SectionBackdrop from "./SectionBackdrop";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

const PortfolioModal = dynamic(() => import("./PortfolioModal"), { ssr: false });

export default function PortfolioGrid() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="relative isolate py-16 sm:py-20">
      <SectionBackdrop variant="portfolio" />
      <div className="wrap">
        <SectionHeading label={t.sections.portfolioEyebrow} title={t.sections.portfolioTitle} />

        <div className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={(index % 3) * 0.08} className="h-full">
              <PortfolioCard project={project} onOpen={() => setSelected(project)} />
            </ScrollReveal>
          ))}
        </div>
      </div>

      {selected ? <PortfolioModal project={selected} onClose={() => setSelected(null)} /> : null}
    </section>
  );
}
