export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.06]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Technical Competencies Matrices */}
        <div className="lg:col-span-2 space-y-6">
          <div className="scroll-slide-down">
            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase font-semibold">
              Core Competencies
            </span>
            <h2 className="text-3xl font-bold text-white mt-1">
              Technical Capabilities Matrix
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="scroll-slide-down stagger-1 spotlight-card p-6 rounded-2xl backdrop-blur-md">
              <div className="flex items-center space-x-2.5 mb-3 text-cyan-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
                <h3 className="font-bold text-white text-base">
                  Frontend &amp; WebGL
                </h3>
              </div>
              <ul className="space-y-2 text-xs font-mono text-slate-300">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span>Next.js 15 (App Router &amp; Server Actions)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span>React 19 &amp; TypeScript 5</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span>Three.js, WebGL &amp; Kinetic Parallax</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span>Tailwind CSS &amp; Fluid Responsive Layouts</span>
                </li>
              </ul>
            </div>

            <div className="scroll-slide-down stagger-2 spotlight-card p-6 rounded-2xl backdrop-blur-md">
              <div className="flex items-center space-x-2.5 mb-3 text-violet-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2"
                  />
                </svg>
                <h3 className="font-bold text-white text-base">
                  Backend &amp; Automation
                </h3>
              </div>
              <ul className="space-y-2 text-xs font-mono text-slate-300">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400"></span>
                  <span>Python (Requests, ETL Pipelines, Pandas)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400"></span>
                  <span>Make.com &amp; Custom Webhooks</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400"></span>
                  <span>Node.js, Express &amp; REST / GraphQL APIs</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400"></span>
                  <span>PostgreSQL, Redis &amp; Concurrency Safeguards</span>
                </li>
              </ul>
            </div>

            <div className="scroll-slide-down stagger-3 spotlight-card p-6 rounded-2xl backdrop-blur-md">
              <div className="flex items-center space-x-2.5 mb-3 text-sky-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <h3 className="font-bold text-white text-base">
                  Web Operations &amp; Performance
                </h3>
              </div>
              <ul className="space-y-2 text-xs font-mono text-slate-300">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                  <span>Core Web Vitals Remediation (LCP &lt; 1.2s)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                  <span>INP (Interaction to Next Paint) sub-100ms</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                  <span>Cloudflare Edge Caching &amp; CDN Mesh</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                  <span>Schema.org JSON-LD Structured Data</span>
                </li>
              </ul>
            </div>

            <div className="scroll-slide-down stagger-4 spotlight-card p-6 rounded-2xl backdrop-blur-md">
              <div className="flex items-center space-x-2.5 mb-3 text-emerald-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <h3 className="font-bold text-white text-base">
                  Technical Leadership
                </h3>
              </div>
              <ul className="space-y-2 text-xs font-mono text-slate-300">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>50+ Enterprise Client Direct Engagements</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Agile / Scrum Sprint Orchestration</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Client POC &amp; Executive Roadmaps</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Team Mentorship &amp; Code Governance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Deloitte Credential & Universities Card */}
        <div className="scroll-slide-down stagger-2 spotlight-card p-7 sm:p-8 rounded-3xl backdrop-blur-md flex flex-col justify-between border border-white/[0.1]">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-mono text-violet-400 tracking-widest uppercase font-semibold">
                Accreditations
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">
                Credentials &amp; Degrees
              </h3>
            </div>

            {/* Deloitte Certification Spotlight */}
            <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30">
              <div className="flex items-center space-x-2 text-emerald-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
                <span className="text-xs font-mono uppercase font-bold tracking-wider">
                  Deloitte Certified
                </span>
              </div>
              <h4 className="text-base font-bold text-white mt-2.5">
                Deloitte Data Analytics &amp; Technology Certification
              </h4>
              <p className="text-xs font-mono text-emerald-300 mt-1">
                Issued: June 2025 • Verified
              </p>
            </div>

            {/* Formal University Degrees */}
            <div className="space-y-4">
              <div className="border-l-2 border-cyan-500/50 pl-3.5">
                <div className="text-sm font-bold text-white">
                  Master of Computer Applications (MCA)
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  Sister Nivedita University, Kolkata
                </div>
              </div>
              <div className="border-l-2 border-violet-500/50 pl-3.5">
                <div className="text-sm font-bold text-white">
                  Bachelor of Computer Applications (BCA)
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  Siliguri Institute of Technology
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/[0.07] text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>Verified Credentials</span>
            <span className="text-cyan-400 font-semibold">100% Authentic</span>
          </div>
        </div>
      </div>
    </section>
  );
}
