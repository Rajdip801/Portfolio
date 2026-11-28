"use client";

import { useState } from "react";
import ThreeCanvas from "@/components/ThreeCanvas";
import AmbientSpotlight from "@/components/AmbientSpotlight";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import TelemetryHUD from "@/components/TelemetryHUD";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import TerminalConsole from "@/components/TerminalConsole";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import CVModal from "@/components/CVModal";
import ScrollObserver from "@/components/ScrollObserver";

export default function Home() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <>
      <ScrollObserver />
      <ThreeCanvas />
      <AmbientSpotlight />
      <ScrollProgressBar />
      <TelemetryHUD />

      <Header onOpenCVModal={() => setCvModalOpen(true)} />

      <main className="relative z-20 pt-28">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <TerminalConsole onOpenCVModal={() => setCvModalOpen(true)} />
        <SkillsSection />
        <ContactSection />

        <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} Rajdip Ghosh. Engineered with Next.js App Router, Three.js &amp; Tailwind CSS.
          </div>
          <div className="flex items-center space-x-4">
            <a href="#hero" className="hover:text-cyan-400 transition">
              Back to Top ↑
            </a>
          </div>
        </footer>
      </main>

      <CVModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </>
  );
}
