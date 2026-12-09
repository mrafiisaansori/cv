"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import Splash from "@/components/Splash";
import TechBackground from "@/components/TechBackground";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import { LanguageProvider } from "@/components/LanguageProvider";

const AboutSection = dynamic(() => import("@/components/AboutSection"), {
  ssr: false,
  loading: () => <SectionLoader />
});
const ExperienceTimeline = dynamic(() => import("@/components/ExperienceTimeline"), { ssr: false });
const SkillsSection = dynamic(() => import("@/components/SkillsSection"), { ssr: false });
const PortfolioGrid = dynamic(() => import("@/components/PortfolioGrid"), { ssr: false });
const CertificationSection = dynamic(() => import("@/components/CertificationSection"), { ssr: false });
const EducationSection = dynamic(() => import("@/components/EducationSection"), { ssr: false });
const ContactSection = dynamic(() => import("@/components/ContactSection"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });

function SectionLoader() {
  return <div className="min-h-[60vh]" aria-hidden />;
}

export default function HomePage() {
  useEffect(() => {
    const timeouts = new Set<number>();

    const scrollToHash = (attempt = 0) => {
      const hash = window.location.hash;
      if (!hash) return;

      const id = decodeURIComponent(hash.slice(1));
      const element = document.getElementById(id);

      if (!element) {
        if (attempt < 40) {
          const timeoutId = window.setTimeout(() => scrollToHash(attempt + 1), 100);
          timeouts.add(timeoutId);
        }
        return;
      }

      const offset = id === "home" ? 0 : 96;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: Math.max(top, 0),
        behavior: attempt === 0 ? "smooth" : "auto"
      });
    };

    const handleHashChange = () => scrollToHash();

    scrollToHash();
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      timeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return (
    <LanguageProvider>
      <Splash />
      <TechBackground />
      <Navbar />
      <div className="relative z-10">
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceTimeline />
        <SkillsSection />
        <PortfolioGrid />
        <CertificationSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      </div>
    </LanguageProvider>
  );
}
