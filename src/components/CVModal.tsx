"use client";

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CVModal({ isOpen, onClose }: CVModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="cvModalContent"
        className="relative w-full max-w-4xl bg-[#090D14] border border-white/[0.12] rounded-3xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-white/[0.02]">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
            <span className="font-mono text-xs text-slate-300 font-bold tracking-wider uppercase">
              Executive Engineering Resume — Rajdip Ghosh
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <a
              href="/Rajdip_Ghosh_Executive_CV.pdf"
              download="Rajdip_Ghosh_Executive_CV.pdf"
              className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white text-xs font-mono flex items-center gap-1.5 transition hover:border-cyan-400/40"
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
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              <span>Download PDF</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-white/[0.05]"
            >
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Printable CV Content */}
        <div className="p-6 sm:p-10 space-y-8 max-h-[80vh] overflow-y-auto font-sans">
          {/* CV Header */}
          <div className="border-b border-white/[0.1] pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-white">Rajdip Ghosh</h2>
              <p className="text-cyan-400 font-mono text-sm mt-1">
                Technical Lead &amp; Full-Stack Developer
              </p>
              <p className="text-slate-400 text-xs mt-1">
                Kolkata, India • Open to Remote, Relocation &amp; On-Site Roles
              </p>
            </div>
            <div className="text-xs font-mono text-slate-400 space-y-1">
              <div>
                Email: <span className="text-slate-200">og.rajdip@gmail.com</span>
              </div>
              <div>
                Credentials:{" "}
                <span className="text-emerald-400 font-bold">Deloitte Certified</span>
              </div>
              <div>
                Portfolio Scope:{" "}
                <span className="text-cyan-300">50+ Active Client Projects</span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-widest mb-2">
              Executive Summary
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Technical Lead and Full-Stack Developer with 4+ years of experience building scalable web applications, orchestrating Agentic &amp; Generative AI workflow automations, and leading engineering squads across 50+ international client properties. Specialized in React, Next.js, Django, Node.js, PHP, MySQL/Supabase, Cloudflare optimization, Make.com automation pipelines, and Technical SEO.
            </p>
          </div>

          {/* Core Technical Stack */}
          <div>
            <h3 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-widest mb-3">
              Core Technical Stack
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-3">
                <span className="font-mono font-bold text-white block mb-1">
                  Full-Stack Engineering
                </span>
                <span className="text-slate-300">
                  React, Next.js (App Router), Django, Node.js, Express, PHP, TypeScript, JavaScript
                </span>
              </div>
              <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-3">
                <span className="font-mono font-bold text-white block mb-1">
                  AI &amp; Workflow Automation
                </span>
                <span className="text-slate-300">
                  Agentic AI Workflows, Generative AI, LLM API Integrations, Make.com, Python Scripting
                </span>
              </div>
              <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-3">
                <span className="font-mono font-bold text-white block mb-1">
                  Database, Cloud &amp; DevOps
                </span>
                <span className="text-slate-300">
                  MySQL, Supabase, Cloudflare, Vercel, Git/Bitbucket, Staging-First CI/CD
                </span>
              </div>
              <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-3">
                <span className="font-mono font-bold text-white block mb-1">
                  CMS, Performance &amp; SEO
                </span>
                <span className="text-slate-300">
                  Enterprise WordPress, Shopify, HubSpot, Core Web Vitals, Technical SEO
                </span>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-widest mb-4">
              Professional Work Experience
            </h3>

            <div className="space-y-6">
              {/* Role 1 */}
              <div className="border-l-2 border-cyan-500 pl-4 space-y-1.5">
                <div className="flex justify-between items-start flex-wrap">
                  <span className="font-bold text-white text-base">
                    Technical Lead &amp; Project Point of Contact (POC)
                  </span>
                  <span className="text-xs font-mono text-cyan-300">
                    Sep 2025 — Present
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  IB Arts Pvt. Ltd. (Sub-brand of JHSEO Agency, USA) • Kolkata, India
                </div>
                <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside pt-1">
                  <li>
                    Lead full-stack engineering delivery and act as primary technical POC across 50+ international web properties spanning custom builds, Shopify, HubSpot, and enterprise WordPress architectures.
                  </li>
                  <li>
                    Enforce staging-first Git deployment workflows, modular child-theme standards, and Cloudflare edge caching to maintain zero-downtime releases.
                  </li>
                  <li>
                    Architect automated operational pipelines using Python, Make.com, and LLM APIs—integrating Generative and Agentic AI workflows to streamline reporting and data syncing.
                  </li>
                  <li>
                    Drive Core Web Vitals and Technical SEO overhauls, consistently elevating Lighthouse performance scores and search visibility across client domains.
                  </li>
                </ul>
              </div>

              {/* Role 2 */}
              <div className="border-l-2 border-violet-500 pl-4 space-y-1.5">
                <div className="flex justify-between items-start flex-wrap">
                  <span className="font-bold text-white text-base">
                    Full-Stack Developer
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Aug 2024 — Aug 2025
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  The BLUR • Kolkata, India
                </div>
                <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside pt-1">
                  <li>
                    Developed and deployed custom full-stack web applications using React, Node.js, PHP/MySQL, and REST APIs.
                  </li>
                  <li>
                    Built responsive, high-converting client platforms with custom backend integrations and optimized SQL query execution.
                  </li>
                  <li>
                    Collaborated directly with design and product teams to translate business requirements into clean, maintainable production code.
                  </li>
                </ul>
              </div>

              {/* Role 3 */}
              <div className="border-l-2 border-slate-600 pl-4 space-y-1.5">
                <div className="flex justify-between items-start flex-wrap">
                  <span className="font-bold text-white text-base">
                    IT Trainer &amp; Full-Stack Developer
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Nov 2022 — Feb 2024
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  Shikharty Infotech • Kolkata, India
                </div>
                <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside pt-1">
                  <li>
                    Delivered hands-on technical training in Django, React, Java/Spring fundamentals, modern web technologies, and cybersecurity.
                  </li>
                  <li>
                    Built internal and client-facing full-stack web modules while mentoring junior developers in Git workflows and clean architecture.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Featured Active Builds */}
          <div>
            <h3 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-widest mb-3">
              Featured Full-Stack Engineering Builds
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="border border-white/[0.08] bg-white/[0.02] rounded-xl p-4 space-y-1.5">
                <div className="font-bold text-white">
                  Full-Stack Publishing &amp; Content Platform
                </div>
                <div className="font-mono text-[11px] text-cyan-300">
                  Django • Python • Technical SEO Routing
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Modular Django web platform engineered with relational database modeling, dynamic <code className="text-cyan-200">sitemap.xml</code> and <code className="text-cyan-200">robots.txt</code> routing, and environment-isolated production deployment.
                </p>
              </div>
              <div className="border border-white/[0.08] bg-white/[0.02] rounded-xl p-4 space-y-1.5">
                <div className="font-bold text-white">
                  Interactive Developer Portfolio &amp; Showcase
                </div>
                <div className="font-mono text-[11px] text-cyan-300">
                  Next.js • React • TypeScript • Tailwind CSS
                </div>
                <p className="text-slate-300 leading-relaxed">
                  High-performance animated portfolio built with Next.js App Router, showcasing full-stack architecture, AI workflow automations, and Core Web Vitals optimization.
                </p>
              </div>
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-white/[0.08]">
            <div>
              <h3 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-widest mb-3">
                Education
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="font-bold text-white">
                    Master of Computer Applications (MCA)
                  </div>
                  <div className="text-slate-400">
                    Sister Nivedita University • 2022 — 2024
                  </div>
                </div>
                <div>
                  <div className="font-bold text-white">
                    Bachelor of Computer Applications (BCA)
                  </div>
                  <div className="text-slate-400">
                    Siliguri Institute of Technology • 2019 — 2022
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-mono font-bold text-emerald-400 uppercase tracking-widest mb-3">
                Certifications
              </h3>
              <div className="space-y-2 text-xs">
                <div>
                  <div className="font-bold text-white">
                    Deloitte Data Analytics Certification
                  </div>
                  <div className="text-slate-400">Issued: June 2025</div>
                </div>
                <div>
                  <div className="font-bold text-white">
                    Deloitte Australia Technology Certification
                  </div>
                  <div className="text-slate-400">Issued: June 2025</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
