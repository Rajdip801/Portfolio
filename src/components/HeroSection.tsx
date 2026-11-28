export default function HeroSection() {
  return (
    <section id="hero" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 lg:pt-16">
      <div className="flex flex-col items-start space-y-7">
        {/* Availability Pill */}
        <div className="scroll-slide-down inline-flex items-center space-x-2.5 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-950/20 backdrop-blur-md shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-medium text-emerald-300 tracking-wide">
            Open to Remote, Hybrid, Travel, Relocation &amp; On-Site Engagements
          </span>
        </div>

        {/* Kinetic Headline */}
        <div className="space-y-4 max-w-5xl scroll-slide-down stagger-1">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
            Architecting{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">
              sub-second systems
            </span>{" "}
            &amp; enterprise pipelines.
          </h1>
          <p className="text-base sm:text-xl text-slate-400 max-w-3xl leading-relaxed pt-2">
            Full-Stack Technical Lead &amp; Operations Architect managing 50+ enterprise client accounts at IB Arts (JHSEO USA). Specializing in Next.js App Router frontends, Python workflow automations, and sub-1.2s Core Web Vitals remediation.
          </p>
        </div>

        {/* Interactive Action CTAs */}
        <div className="flex flex-wrap gap-4 pt-2 scroll-slide-down stagger-2">
          <a
            href="#projects"
            className="px-6 py-3.5 rounded-xl text-sm font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-all duration-300 shadow-xl shadow-cyan-500/25 flex items-center space-x-2 hover:-translate-y-0.5"
          >
            <span>View Engineering Deployments</span>
            <svg
              className="w-4 h-4"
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
          </a>
          <a
            href="#terminal"
            className="px-6 py-3.5 rounded-xl text-sm font-semibold bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.12] text-white transition-all duration-300 flex items-center space-x-2 backdrop-blur-md hover:-translate-y-0.5"
          >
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
                d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span>Open Interactive Terminal</span>
          </a>
        </div>

        {/* Metrics HUD */}
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8">
          <div className="scroll-slide-down stagger-1 spotlight-card p-6 rounded-2xl backdrop-blur-md">
            <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-mono tracking-tight">
              50+
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1.5 uppercase tracking-wide">
              Enterprise Accounts
            </div>
            <div className="text-[11px] text-slate-400 font-mono mt-1">
              IB Arts / JHSEO USA Oversight
            </div>
          </div>

          <div className="scroll-slide-down stagger-2 spotlight-card p-6 rounded-2xl backdrop-blur-md">
            <div className="text-3xl sm:text-4xl font-black text-violet-400 font-mono tracking-tight">
              &lt; 1.2s
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1.5 uppercase tracking-wide">
              Core Web Vitals LCP
            </div>
            <div className="text-[11px] text-slate-400 font-mono mt-1">
              P95 Sub-100ms INP Compliance
            </div>
          </div>

          <div className="scroll-slide-down stagger-3 spotlight-card p-6 rounded-2xl backdrop-blur-md">
            <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono tracking-tight">
              4+ Yrs
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1.5 uppercase tracking-wide">
              Production Experience
            </div>
            <div className="text-[11px] text-slate-400 font-mono mt-1">
              Architecture &amp; Team Leadership
            </div>
          </div>

          <div className="scroll-slide-down stagger-4 spotlight-card p-6 rounded-2xl backdrop-blur-md">
            <div className="text-3xl sm:text-4xl font-black text-sky-400 font-mono tracking-tight">
              99.9%
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1.5 uppercase tracking-wide">
              Pipeline Reliability
            </div>
            <div className="text-[11px] text-slate-400 font-mono mt-1">
              Python &amp; Make Automations
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
