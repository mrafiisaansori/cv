"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import Logo from "./Logo";

const DURATION = 2000;
const RING = 2 * Math.PI * 52;

export default function Splash() {
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [pct, setPct] = useState(0);

  // Tile follows the pointer: the one interactive bit.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 160, damping: 16 };
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-18, 18]), spring);
  const rotateX = useSpring(useTransform(my, [-1, 1], [18, -18]), spring);

  const close = useCallback(() => {
    document.documentElement.classList.add("splash-done"); // releases the hero entrance
    document.body.style.overflow = "";
    setOpen(false);
  }, []);

  useEffect(() => {
    if (reduce) return close();
    document.body.style.overflow = "hidden";
    let raf = 0;
    let done = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1);
      setPct(Math.round((1 - Math.pow(1 - t, 2.2)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else done = window.setTimeout(close, 350);
    };
    raf = requestAnimationFrame(tick);
    const skip = () => close();
    window.addEventListener("keydown", skip);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
      window.removeEventListener("keydown", skip);
      document.body.style.overflow = "";
    };
  }, [reduce, close]);

  const ease = [0.76, 0, 0.24, 1] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[100] cursor-pointer"
          onClick={close}
          onPointerMove={(e) => {
            mx.set((e.clientX / window.innerWidth) * 2 - 1);
            my.set((e.clientY / window.innerHeight) * 2 - 1);
          }}
          aria-hidden
        >
          <motion.div className="absolute inset-x-0 top-0 h-1/2 bg-bg" exit={{ y: "-100%" }} transition={{ duration: 0.7, ease }} />
          <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-bg" exit={{ y: "100%" }} transition={{ duration: 0.7, ease }} />

          <motion.div className="absolute inset-0 grid place-items-center" exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
            <div className="flex flex-col items-center">
              <div className="relative grid h-28 w-28 place-items-center [perspective:600px]">
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 112 112" fill="none">
                  <circle cx="56" cy="56" r="52" stroke="rgba(150,185,235,0.14)" strokeWidth="1.5" />
                  <circle
                    cx="56"
                    cy="56"
                    r="52"
                    stroke="#4d94ff"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeDasharray={RING}
                    strokeDashoffset={RING * (1 - pct / 100)}
                  />
                </svg>
                <motion.div style={{ rotateX, rotateY }} className="h-16 w-16">
                  <Logo className="h-full w-full" />
                </motion.div>
              </div>

            </div>
            <p className="absolute bottom-8 font-mono text-xs text-mute">{language === "id" ? "Klik untuk lewati" : "Click to skip"}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
