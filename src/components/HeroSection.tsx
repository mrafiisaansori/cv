"use client";

import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { useLanguage } from "./LanguageProvider";
import MagneticButton from "./MagneticButton";

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

// Soft edge on the left and bottom so the cutout melts into the blue backdrop.
const fade: React.CSSProperties = {
  maskImage: "linear-gradient(to bottom, #000 82%, transparent), linear-gradient(to right, transparent, #000 18%)",
  maskComposite: "intersect",
  WebkitMaskImage: "linear-gradient(to bottom, #000 82%, transparent), linear-gradient(to right, transparent, #000 18%)",
  WebkitMaskComposite: "source-in"
};
const portrait = "h-[50svh] w-auto max-w-full lg:h-[min(84svh,780px)]";

export default function HeroSection() {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);
  const [video, setVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // ponytail: VP9 alpha WebM is not rendered by WebKit (Safari, every iOS browser), so they keep the still cutout.
    const webkit = /iP(hone|ad|od)|^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
    setVideo(!webkit && !matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  const [first, second, ...rest] = profile.name.split(" ");

  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="hero-glow" />
        <div className="hero-grid" />
        <Image
          src="/images/circuit.svg"
          alt=""
          width={1600}
          height={900}
          unoptimized
          priority
          className="absolute right-0 top-0 hidden h-full w-[62%] object-cover opacity-50 [mask-image:linear-gradient(to_left,#000_25%,transparent)] md:block"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-bg to-transparent" />

      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-8 pt-24 lg:min-h-[min(88svh,780px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-12 lg:pt-20">
        <div className="max-w-[34rem] pb-12 lg:pb-0">
          <p className="rise inline-flex items-center gap-2 text-[13px] text-soft" style={step(0)}>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {t.hero.badge}
          </p>

          <h1
            className="rise mt-6 text-[2.5rem] font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.75rem]"
            style={step(1)}
          >
            {first} {second}
            <span className="block">{rest.join(" ")}</span>
          </h1>

          <p className="rise mt-4 text-xl font-medium text-brandHi sm:text-2xl" style={step(2)}>
            {t.hero.role}
          </p>

          <p className="rise mt-8 text-base leading-7 text-soft sm:text-[17px]" style={step(3)}>
            {t.hero.description}
          </p>

          <div className="rise mt-10 flex flex-wrap gap-3" style={step(4)}>
            <MagneticButton href="#portfolio">
              {t.hero.viewProjects}
              <ArrowRight size={16} strokeWidth={1.5} />
            </MagneticButton>
            <MagneticButton href="#contact" variant="secondary">
              <Mail size={16} strokeWidth={1.5} />
              {t.hero.contactMe}
            </MagneticButton>
          </div>
        </div>

        {/* On small screens the portrait comes first. The clip starts with the entrance animation so it is not spent behind the splash. */}
        <div
          className="rise order-first flex justify-center lg:order-none lg:justify-end"
          style={step(2)}
          onAnimationStart={() => videoRef.current?.play().catch(() => {})}
        >
          {video ? (
            <video
              ref={videoRef}
              src={profile.video}
              poster={profile.videoPoster}
              width={720}
              height={1080}
              muted
              playsInline
              preload="auto"
              aria-label={profile.name}
              className={`aspect-[2/3] ${portrait}`}
              style={fade}
            />
          ) : (
            <Image
              src={imageError ? profile.fallbackImage : profile.image}
              alt={profile.name}
              width={720}
              height={1080}
              priority
              quality={95}
              unoptimized={imageError}
              sizes="(max-width: 1024px) 50svh, 480px"
              className={portrait}
              style={fade}
              onError={() => setImageError(true)}
            />
          )}
        </div>
      </div>

      <div className="rise wrap" style={step(5)}>
        <dl className="flex flex-wrap items-baseline gap-x-12 gap-y-2 border-t border-line py-6">
          {t.hero.stats.map((stat) => {
            const [figure, ...label] = stat.split(" ");
            return (
              <div key={stat} className="flex items-baseline gap-3">
                <dt className="font-mono text-xl tabular-nums text-ink">{figure}</dt>
                <dd className="text-[13px] text-soft">{label.join(" ")}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
