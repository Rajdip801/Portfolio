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
                Full-Stack Technical Lead &amp; Web Operations Architect
              </p>
              <p className="text-slate-400 text-xs mt-1">
                Kolkata, India • Open to Remote, Travel &amp; On-Site Engagements
              </p>
            </div>
            <div className="text-xs font-mono text-slate-400 space-y-1">
              <div>
                Email: <span className="text-slate-200">og.rajdip@gmail.com</span>
              </div>
              <div>
                Credentials: <span className="text-emerald-400 font-bold">Deloitte Certified</span>
              </div>
              <div>
                Accounts Managed: <span className="text-cyan-300">50+ Enterprise Clients</span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-widest mb-2">
              Executive Summary
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              High-impact Full-Stack Technical Lead with 4+ years of experience leading engineering squads, executing sub-1.2s Core Web Vitals site speed modernizations, and building fault-tolerant Python ETL lead ingestion pipelines for 50+ enterprise North American client accounts. Expert in Next.js App Router, React 19, Node.js, Python, PostgreSQL, and Make.com automations.
            </p>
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
                    Technical Lead &amp; Point of Contact (POC)
                  </span>
                  <span className="text-xs font-mono text-cyan-300">
                    2025 — Present
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  IB Arts Pvt. Ltd. (JHSEO Agency, USA)
                </div>
                <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside pt-1">
                  <li>
                    Directed full-stack engineering operations across 50+ enterprise client accounts.
                  </li>
                  <li>
                    Led Next.js frontend overhauls, achieving sub-1.2s Core Web Vitals LCP and sub-100ms INP benchmarks.
                  </li>
                  <li>
                    Built automated Python &amp; Make.com CRM lead ingestion pipelines with 85% processing latency reduction.
                  </li>
                  <li>
                    Served as prime Technical POC interfacing between US client leadership and engineering teams.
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
                    2022 — 2023
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  The BLUR (Kolkata, India)
                </div>
                <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside pt-1">
                  <li>
                    Built high-throughput web applications using React, Node.js, Express, and PostgreSQL.
                  </li>
                  <li>
                    Designed custom RBAC security schemas and payment gateway webhook handlers.
                  </li>
                  <li>
                    Optimized PostgreSQL queries and implemented Redis caching to cut server response overhead by 40%.
                  </li>
                </ul>
              </div>

              {/* Role 3 */}
              <div className="border-l-2 border-slate-600 pl-4 space-y-1.5">
                <div className="flex justify-between items-start flex-wrap">
                  <span className="font-bold text-white text-base">
                    Software Developer &amp; Technical Trainer
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    2021 — 2022
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  Shikharty Infotech (Siliguri, India)
                </div>
                <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside pt-1">
                  <li>
                    Delivered modern responsive web applications and managed production software releases.
                  </li>
                  <li>
                    Mentored 100+ junior developers in JavaScript ES6+, React, and modern web architecture.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-widest mb-3">
                Degrees
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="font-bold text-white">
                    Master of Computer Applications (MCA)
                  </div>
                  <div className="text-slate-400">
                    Sister Nivedita University
                  </div>
                </div>
                <div>
                  <div className="font-bold text-white">
                    Bachelor of Computer Applications (BCA)
                  </div>
                  <div className="text-slate-400">
                    Siliguri Institute of Technology
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-mono font-bold text-emerald-400 uppercase tracking-widest mb-3">
                Certifications
              </h3>
              <div className="text-xs">
                <div className="font-bold text-white">
                  Deloitte Data Analytics &amp; Technology Certification
                </div>
                <div className="text-slate-400">
                  Issued: June 2025 • Verified Credential
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
