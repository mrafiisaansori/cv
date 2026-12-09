"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { useLanguage } from "./LanguageProvider";

const fallbackProjectImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='675' viewBox='0 0 1200 675'%3E%3Crect width='1200' height='675' fill='%230e2038'/%3E%3Cpath d='M160 200h420M160 270h640M160 340h520' stroke='%2335527c' stroke-width='20' stroke-linecap='round'/%3E%3C/svg%3E";

export default function PortfolioCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { t, language } = useLanguage();
  const [imageError, setImageError] = useState(false);

  return (
    <article className="lift group h-full overflow-hidden rounded-2xl border border-line bg-surface hover:bg-raised">
      <button type="button" onClick={onOpen} className="flex h-full w-full flex-col text-left">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-raised">
          <div className="thumb absolute inset-0">
          <Image
            src={imageError ? fallbackProjectImage : project.image}
            alt={project.title}
            fill
            quality={62}
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
            unoptimized={imageError}
            onError={() => setImageError(true)}
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="font-mono text-xs text-mute">
            {project.category} · {project.role}
          </p>
          <h3 className="mt-2.5 text-lg font-medium leading-snug text-ink">{project.title}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-soft">{project.description[language]}</p>

          <p className="mt-4 text-[13px] leading-6 text-brandHi">{project.techStack.slice(0, 4).join(" / ")}</p>

          <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm text-ink">
            {t.portfolio.viewDetail}
            <ArrowUpRight size={15} strokeWidth={1.5} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </button>
    </article>
  );
}
