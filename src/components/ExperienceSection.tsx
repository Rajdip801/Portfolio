export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.06]"
    >
      <div className="scroll-slide-down flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase font-semibold">
            Career Milestones
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            Enterprise Work History
          </h2>
        </div>
        <p className="text-xs font-mono text-slate-400 mt-2 md:mt-0 flex items-center gap-1.5">
          <svg
            className="w-4 h-4 text-cyan-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Verified Engineering Leadership Roles
        </p>
      </div>

      <div className="space-y-6">
        {/* Experience Card 1: IB Arts */}
        <div className="scroll-slide-down stagger-1 spotlight-card p-6 sm:p-8 rounded-3xl backdrop-blur-md">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-5">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                Technical Lead &amp; Point of Contact (POC)
              </h3>
              <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm text-slate-400">
                <span className="text-cyan-300 font-semibold text-base">
                  IB Arts Pvt. Ltd. (JHSEO Agency, USA)
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-slate-300 font-mono text-xs">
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
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  USA Client Engagements (Hybrid / Remote)
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 self-start">
              2025 — Present
            </span>
          </div>

          <ul className="space-y-3 mb-6 text-slate-300 text-sm sm:text-base leading-relaxed">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0"></span>
              <span>
                Spearheading full-stack engineering operations and architectural roadmaps for 50+ enterprise client accounts across North America.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0"></span>
              <span>
                Directing Next.js frontend migrations and Core Web Vitals overhauls, consistently delivering sub-1.2s LCP and sub-100ms INP benchmarks.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0"></span>
              <span>
                Architected automated Python and Make.com CRM lead ingestion pipelines, reducing processing latency by 85%.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0"></span>
              <span>
                Serving as prime Technical POC, bridging client executive stakeholders, product designers, and cross-functional engineering squads.
              </span>
            </li>
          </ul>

          <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.06]">
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              Next.js 15 App Router
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              Python Automation
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              Core Web Vitals Remediation
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              Technical Leadership
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              Make.com ETL
            </span>
          </div>
        </div>

        {/* Experience Card 2: The BLUR */}
        <div className="scroll-slide-down stagger-2 spotlight-card p-6 sm:p-8 rounded-3xl backdrop-blur-md">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-5">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                Full-Stack Developer
              </h3>
              <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm text-slate-400">
                <span className="text-cyan-300 font-semibold text-base">
                  The BLUR
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-slate-300 font-mono text-xs">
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
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Kolkata, India
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-white/[0.05] border border-white/[0.1] text-slate-300 self-start">
              2024 — 2025
            </span>
          </div>

          <ul className="space-y-3 mb-6 text-slate-300 text-sm sm:text-base leading-relaxed">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0"></span>
              <span>
                Architected high-throughput web applications using React, Node.js, Express, and PostgreSQL.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0"></span>
              <span>
                Built custom RBAC authentication schemas and integrated asynchronous payment gateway webhook handlers.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0"></span>
              <span>
                Tuned PostgreSQL queries and implemented Redis caching layers to reduce server response overhead by 40%.
              </span>
            </li>
          </ul>

          <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.06]">
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              React
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              Node.js
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              PostgreSQL
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              Redis
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              RBAC Security
            </span>
          </div>
        </div>

        {/* Experience Card 3: Shikharty Infotech */}
        <div className="scroll-slide-down stagger-3 spotlight-card p-6 sm:p-8 rounded-3xl backdrop-blur-md">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-5">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                Software Developer &amp; Technical Trainer
              </h3>
              <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm text-slate-400">
                <span className="text-cyan-300 font-semibold text-base">
                  Shikharty Infotech
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-slate-300 font-mono text-xs">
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
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Kolkata, India
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-white/[0.05] border border-white/[0.1] text-slate-300 self-start">
              2022 — 2024
            </span>
          </div>

          <ul className="space-y-3 mb-6 text-slate-300 text-sm sm:text-base leading-relaxed">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0"></span>
              <span>
                Delivered modern responsive web applications and managed production software updates.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 flex-shrink-0"></span>
              <span>
                Led technical masterclasses in JavaScript ES6+, DOM optimization, and modern React design patterns for 100+ students and junior engineers.
              </span>
            </li>
          </ul>

          <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.06]">
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              JavaScript ES6+
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              React Framework
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
              Technical Mentorship
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
