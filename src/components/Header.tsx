"use client";

import { useState } from "react";

interface HeaderProps {
  onOpenCVModal: () => void;
}

export default function Header({ onOpenCVModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-[#05070B]/80 border-b border-white/[0.08] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="group flex items-center space-x-3.5 focus:outline-none">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-sky-400 to-violet-600 flex items-center justify-center font-mono font-bold text-white shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform duration-300">
            RG
          </div>
          <div>
            <span className="font-bold text-base tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              Rajdip Ghosh
            </span>
            <p className="text-[11px] font-mono text-cyan-400/90 tracking-widest uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Tech Lead &amp; Architect
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 border border-white/[0.08] px-3 py-1.5 rounded-full bg-white/[0.02] backdrop-blur-md">
          <a
            href="#experience"
            className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] rounded-full transition-all"
          >
            Experience
          </a>
          <a
            href="#projects"
            className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] rounded-full transition-all"
          >
            Deployments
          </a>
          <a
            href="#terminal"
            className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] rounded-full transition-all"
          >
            Terminal
          </a>
          <a
            href="#skills"
            className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] rounded-full transition-all"
          >
            Skills &amp; Certs
          </a>
          <a
            href="#contact"
            className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] rounded-full transition-all"
          >
            Contact
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          {/* CV Trigger Button */}
          <button
            onClick={onOpenCVModal}
            className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.1] hover:border-cyan-400/40 transition-all shadow-sm backdrop-blur-md"
          >
            <svg
              className="w-3.5 h-3.5 text-cyan-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>Inspect CV</span>
          </button>

          {/* Engage Contact CTA */}
          <a
            href="#contact"
            className="relative inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold text-white overflow-hidden group bg-gradient-to-r from-cyan-500 to-violet-600 hover:opacity-95 transition shadow-lg shadow-cyan-500/25"
          >
            <span className="flex items-center space-x-1.5">
              <span>Engage</span>
              <svg
                className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </a>

          {/* Mobile Drawer Hamburger */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-xl text-slate-300 bg-white/[0.04] border border-white/[0.1] hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-6 pt-3 pb-6 bg-[#05070B]/95 border-b border-white/[0.1] backdrop-blur-2xl space-y-2">
          <a
            href="#experience"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-300 hover:text-cyan-400"
          >
            Career Experience
          </a>
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-300 hover:text-cyan-400"
          >
            Enterprise Deployments
          </a>
          <a
            href="#terminal"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-300 hover:text-cyan-400"
          >
            Interactive Terminal
          </a>
          <a
            href="#skills"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-300 hover:text-cyan-400"
          >
            Skills &amp; Credentials
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-slate-300 hover:text-cyan-400"
          >
            Contact &amp; Ingestion
          </a>
        </div>
      )}
    </header>
  );
}
