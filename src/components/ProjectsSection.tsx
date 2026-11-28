"use client";

import { useEffect } from "react";

export default function ProjectsSection() {
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>("[data-tilt]");
    cards.forEach((card) => {
      const handleMouseMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -7;
        const rotateY = ((x - centerX) / centerX) * 7;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
      };

      const handleMouseLeave = () => {
        card.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      };

      card.addEventListener("mousemove", handleMouseMove);
      card.addEventListener("mouseleave", handleMouseLeave);
    });
  }, []);

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.06]"
    >
      <div className="scroll-slide-down flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase font-semibold">
            Featured Architectures
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            Enterprise Deployments
          </h2>
        </div>
        <p className="text-xs font-mono text-slate-400 mt-2 md:mt-0">
          Hover cards to experience 3D kinetic perspective
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Project 1: Enterprise Lead Pipeline */}
        <div
          className="scroll-slide-down stagger-1 tilt-card spotlight-card p-8 rounded-3xl backdrop-blur-md flex flex-col justify-between"
          data-tilt
        >
          <div>
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs font-mono text-cyan-400 font-semibold tracking-wide">
                Python • Make.com • Webhooks
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                85% Latency Drop
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Enterprise Lead Normalization Pipeline
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Fault-tolerant event ingestion system processing thousands of incoming webhook payloads across client properties. Implemented regex normalization, CRM deduplication, and automated exponential-backoff retry queues with zero data loss.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between">
            <div className="flex gap-2">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/[0.04] text-slate-300">
                #ETL
              </span>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/[0.04] text-slate-300">
                #ZeroLoss
              </span>
            </div>
            <span className="text-xs font-mono text-cyan-400 flex items-center gap-1">
              Production Verified
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
        </div>

        {/* Project 2: VIPS OTT Platform */}
        <div
          className="scroll-slide-down stagger-2 tilt-card spotlight-card p-8 rounded-3xl backdrop-blur-md flex flex-col justify-between"
          data-tilt
        >
          <div>
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs font-mono text-violet-400 font-semibold tracking-wide">
                Next.js • Node.js • RBAC • CDN
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-violet-500/10 text-violet-300 border border-violet-500/30">
                Sub-Second Streaming
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              VIPS OTT Streaming Platform
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              High-throughput digital media engine featuring multi-tier RBAC authentication, HLS adaptive video streams, automated watch history telemetry, and ultra-crisp responsive client interfaces built with Next.js.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between">
            <div className="flex gap-2">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/[0.04] text-slate-300">
                #HighConcurrency
              </span>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/[0.04] text-slate-300">
                #MediaCDN
              </span>
            </div>
            <span className="text-xs font-mono text-violet-400 flex items-center gap-1">
              Production Verified
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
        </div>

        {/* Project 3: JBL & Co. Hotel Reservation */}
        <div
          className="scroll-slide-down stagger-3 tilt-card spotlight-card p-8 rounded-3xl backdrop-blur-md flex flex-col justify-between"
          data-tilt
        >
          <div>
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs font-mono text-emerald-400 font-semibold tracking-wide">
                React • Node.js • PostgreSQL • Redis
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                100% Concurrency Safe
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              JBL &amp; Co. Hotel Reservation Engine
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Real-time room inventory management system featuring live availability locking, dynamic rate computation, transactional integrity, and zero double-booking concurrency guarantees under peak booking spikes.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between">
            <div className="flex gap-2">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/[0.04] text-slate-300">
                #StateLocking
              </span>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/[0.04] text-slate-300">
                #PostgreSQL
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              Production Verified
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
        </div>

        {/* Project 4: Enterprise Web Vitals Overhaul */}
        <div
          className="scroll-slide-down stagger-4 tilt-card spotlight-card p-8 rounded-3xl backdrop-blur-md flex flex-col justify-between"
          data-tilt
        >
          <div>
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs font-mono text-sky-400 font-semibold tracking-wide">
                Next.js Edge • Cloudflare • Dynamic Hydration
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-sky-500/10 text-sky-300 border border-sky-500/30">
                sub-1.2s LCP Remediation
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Enterprise Core Web Vitals Overhaul
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Performance modernization framework deployed across 50+ business domains. Remediated render-blocking assets, font subsets, and JavaScript hydration weight to achieve 95+ Google PageSpeed and sub-100ms INP metrics.
            </p>
          </div>
          <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between">
            <div className="flex gap-2">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/[0.04] text-slate-300">
                #P95Standard
              </span>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/[0.04] text-slate-300">
                #EdgeOptimized
              </span>
            </div>
            <span className="text-xs font-mono text-sky-400 flex items-center gap-1">
              Production Verified
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
