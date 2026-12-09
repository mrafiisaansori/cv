"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ExternalLink, Github, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Project } from "@/data/projects";
import { useLanguage } from "./LanguageProvider";
import MagneticButton from "./MagneticButton";

const fallbackProjectImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='675' viewBox='0 0 1200 675'%3E%3Crect width='1200' height='675' fill='%230e2038'/%3E%3Cpath d='M160 200h420M160 270h640M160 340h520' stroke='%2335527c' stroke-width='20' stroke-linecap='round'/%3E%3C/svg%3E";

export default function PortfolioModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { t, language } = useLanguage();
  const [imageError, setImageError] = useState(false);
  const [showInactiveUrlNotice, setShowInactiveUrlNotice] = useState(false);
  const reduceMotion = useReducedMotion();
  const hasUrlField = typeof project?.url !== "undefined";

  const handleOpenUrl = () => {
    const url = project?.url?.trim();

    if (!url) {
      setShowInactiveUrlNotice(true);
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  useEffect(() => setImageError(false), [project?.slug]);

  useEffect(() => {
    setShowInactiveUrlNotice(false);
  }, [project?.slug]);

  useEffect(() => {
    if (!showInactiveUrlNotice) return;

    const timeoutId = window.setTimeout(() => setShowInactiveUrlNotice(false), 3200);
    return () => window.clearTimeout(timeoutId);
  }, [showInactiveUrlNotice]);

  // Portal to <body>: inside the page wrapper (z-10) the drawer would sit under the fixed navbar.
  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] flex justify-end bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={onClose}
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onMouseDown={(event) => event.stopPropagation()}
            className="relative flex h-full w-full max-w-[480px] flex-col overflow-y-auto border-l border-line bg-surface text-ink"
          >
            <button
              type="button"
              aria-label={t.portfolio.close}
              onClick={onClose}
              className="absolute right-3 top-3 z-30 grid h-11 w-11 place-items-center rounded-lg bg-bg/80 text-ink backdrop-blur-sm transition-colors hover:bg-bg"
            >
              <X size={18} strokeWidth={1.5} />
            </button>

            <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-raised">
              <Image
                src={imageError ? fallbackProjectImage : project.image}
                alt={project.title}
                fill
                sizes="480px"
                quality={72}
                unoptimized={imageError}
                onError={() => setImageError(true)}
                className="object-cover object-center"
              />
            </div>

            <div className="flex-1 p-6 sm:p-8">
              <p className="font-mono text-xs text-mute">
                {project.category} · {project.role}
              </p>
              <h3 className="mt-3 text-2xl font-medium leading-tight text-ink">{project.title}</h3>
              <p className="mt-1 font-mono text-[13px] text-brandHi">{t.portfolio.overview}</p>
              <p className="mt-3 text-[15px] leading-7 text-soft">{project.description[language]}</p>

              {(hasUrlField || project.demo || project.repo) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {hasUrlField && (
                    <MagneticButton onClick={handleOpenUrl}>
                      {t.portfolio.visitWebsite} <ExternalLink size={15} strokeWidth={1.5} />
                    </MagneticButton>
                  )}
                  {project.demo && (
                    <MagneticButton href={project.demo} target="_blank">
                      {t.portfolio.liveDemo} <ExternalLink size={15} strokeWidth={1.5} />
                    </MagneticButton>
                  )}
                  {project.repo && (
                    <MagneticButton href={project.repo} target="_blank" variant="secondary">
                      {t.portfolio.sourceCode} <Github size={15} strokeWidth={1.5} />
                    </MagneticButton>
                  )}
                </div>
              )}

              <AnimatePresence>
                {showInactiveUrlNotice && (
                  <motion.div
                    role="status"
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-amber-400/25 bg-amber-400/10 px-3.5 py-2.5 text-sm text-amber-100"
                  >
                    <span>{t.portfolio.inactiveUrl}</span>
                    <button
                      type="button"
                      aria-label={t.portfolio.closeNotification}
                      onClick={() => setShowInactiveUrlNotice(false)}
                      className="grid h-8 w-8 flex-none place-items-center rounded-md text-amber-100 transition hover:bg-amber-300/15"
                    >
                      <X size={14} strokeWidth={1.5} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8">
                <h4 className="text-sm font-medium text-ink">{t.portfolio.keyFeatures}</h4>
                <ul className="mt-3 space-y-2">
                  {project.features[language].map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-6 text-soft">
                      <Check size={16} strokeWidth={1.5} className="mt-1 flex-none text-brandHi" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <h4 className="text-sm font-medium text-ink">{t.portfolio.techStack}</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <li key={tech} className="rounded-md border border-line px-2.5 py-1 text-[13px] text-soft">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
