"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import LanguageToggle from "./LanguageToggle";
import MagneticButton from "./MagneticButton";
import { useLanguage } from "./LanguageProvider";
import Logo from "./Logo";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const navItems = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "skills", href: "#skills" },
  { key: "portfolio", href: "#portfolio" },
  { key: "certification", href: "#certification" },
  { key: "contact", href: "#contact" }
] as const;

export default function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const current = navItems
        .map((item) => ({ item, element: document.querySelector(item.href) as HTMLElement | null }))
        .filter(({ element }) => element)
        .findLast(({ element }) => element!.offsetTop - 200 <= window.scrollY);

      if (current) setActive(current.item.href);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu jump: the target section settles in (fade + 14px rise) as the scroll arrives.
  const settle = (href: string) => {
    if (href === "#home" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = document.querySelector<HTMLElement>(href);
    window.setTimeout(
      () =>
        el?.animate(
          [{ opacity: 0.4, transform: "translate3d(0,14px,0)" }, { opacity: 1, transform: "none" }],
          { duration: 500, easing: "cubic-bezier(0.22,1,0.36,1)" }
        ),
      450
    );
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        scrolled || open ? "border-line bg-bg/90" : "border-transparent bg-gradient-to-b from-bg/80 to-transparent"
      )}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-6">
        <Link
          href="#home"
          onClick={() => setOpen(false)}
          aria-label={profile.name}
          className="group block"
        >
          <Logo className="h-10 w-10 transition-transform duration-300 ease-out group-hover:rotate-45" />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => settle(item.href)}
              className={cn(
                "group relative px-3 py-2 text-[13px] transition-colors duration-200",
                active === item.href ? "text-ink" : "text-soft hover:text-ink"
              )}
            >
              {t.nav[item.key]}
              <span
                className={cn(
                  "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-brandHi transition-transform duration-300 ease-out",
                  active === item.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                )}
              />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <MagneticButton href="#contact" className="hidden min-h-9 px-4 lg:inline-flex">
            {t.hero.contactMe}
          </MagneticButton>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-lg border border-line text-ink lg:hidden"
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <div className="wrap py-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setOpen(false);
                    settle(item.href);
                  }}
                  className={cn(
                    "flex min-h-11 items-center text-[15px] transition-colors",
                    active === item.href ? "text-brandHi" : "text-soft hover:text-ink"
                  )}
                >
                  {t.nav[item.key]}
                </Link>
              ))}
              <MagneticButton href="#contact" onClick={() => setOpen(false)} className="mb-2 mt-3 w-full">
                {t.hero.contactMe}
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
