"use client";

import { useState, useRef, ReactNode } from "react";

interface TerminalConsoleProps {
  onOpenCVModal: () => void;
}

interface LogEntry {
  id: number;
  content: ReactNode;
}

export default function TerminalConsole({ onOpenCVModal }: TerminalConsoleProps) {
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      content: (
        <div className="text-slate-500">
          &gt; SYSTEM BOOT: High-concurrency WebGL engine initialized.
        </div>
      ),
    },
    {
      id: 2,
      content: (
        <div className="text-slate-400">
          &gt; STATUS 200: Next.js edge-runtime connected to global mesh.
        </div>
      ),
    },
    {
      id: 3,
      content: (
        <div className="text-cyan-400">
          &gt; DAEMON: Webhook ingestion listener ready on port 443.
        </div>
      ),
    },
    {
      id: 4,
      content: (
        <div className="text-violet-400">
          &gt; TIP: Type &apos;audit&apos;, &apos;ping&apos;, &apos;skills&apos;, &apos;whoami&apos;, &apos;clear&apos;, or &apos;help&apos; into the prompt below.
        </div>
      ),
    },
  ]);

  const [inputVal, setInputVal] = useState("");
  const [isAuditing, setIsAuditing] = useState(false);
  const streamRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(5);

  const appendLog = (content: ReactNode) => {
    setLogs((prev) => [...prev, { id: nextId.current++, content }]);
    setTimeout(() => {
      if (streamRef.current) {
        streamRef.current.scrollTop = streamRef.current.scrollHeight;
      }
    }, 50);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const cmd = inputVal.trim().toLowerCase();
      setInputVal("");
      if (!cmd) return;

      appendLog(
        <div className="text-white font-bold">&gt; rajdip@edge:~$ {cmd}</div>
      );

      switch (cmd) {
        case "help":
          appendLog(
            <div>
              <div className="text-cyan-300">Available Edge Commands:</div>
              <div>• <span className="text-white font-bold">audit</span> : Run synthetic Core Web Vitals benchmark audit.</div>
              <div>• <span className="text-white font-bold">ping</span> : Check edge mesh latency &amp; packet roundtrips.</div>
              <div>• <span className="text-white font-bold">skills</span> : Output technical capabilities breakdown.</div>
              <div>• <span className="text-white font-bold">whoami</span> : Print engineer background &amp; role profile.</div>
              <div>• <span className="text-white font-bold">projects</span> : View enterprise architecture deployments.</div>
              <div>• <span className="text-white font-bold">exp</span> : Output career timeline.</div>
              <div>• <span className="text-white font-bold">cv</span> : Open executive resume modal.</div>
              <div>• <span className="text-white font-bold">contact</span> : Show direct communication channels.</div>
              <div>• <span className="text-white font-bold">clear</span> : Clear console logs.</div>
            </div>
          );
          break;

        case "audit":
          runAudit();
          break;

        case "ping":
          pingMesh();
          break;

        case "skills":
          appendLog(
            <div>
              <div className="text-violet-300">&gt; CAPABILITIES MATRIX:</div>
              <div>[Frontend] Next.js 15, React 19, TypeScript, Three.js, Tailwind CSS</div>
              <div>[Backend] Python (ETL/Requests), Node.js, Express, PostgreSQL, Redis</div>
              <div>[Automations] Make.com Webhook Pipelines, CRM Ingestion (85% speedup)</div>
              <div>[WebOps] Core Web Vitals Remediation (sub-1.2s LCP, sub-100ms INP)</div>
            </div>
          );
          break;

        case "whoami":
          appendLog(
            <div>
              <div className="text-emerald-300">&gt; RAJDIP GHOSH PROFILE:</div>
              <div>Technical Lead &amp; Point of Contact at IB Arts Pvt. Ltd. (JHSEO Agency USA).</div>
              <div>Orchestrating 50+ enterprise North American client accounts.</div>
              <div>Deloitte Certified in Data Analytics &amp; Technology.</div>
            </div>
          );
          break;

        case "projects":
          appendLog(
            <div>
              <div className="text-cyan-300">&gt; ENTERPRISE DEPLOYMENTS:</div>
              <div>1. Enterprise Lead Normalization Pipeline (Python, Make.com)</div>
              <div>2. VIPS OTT Streaming Platform (Next.js, RBAC, CDN)</div>
              <div>3. JBL &amp; Co. Hotel Reservation Engine (React, PostgreSQL, Redis)</div>
              <div>4. Enterprise Web Vitals Overhaul (sub-1.2s LCP remediation)</div>
            </div>
          );
          break;

        case "exp":
          appendLog(
            <div>
              <div className="text-slate-300">&gt; CAREER HISTORY:</div>
              <div>• 2023-Present: Technical Lead &amp; POC @ IB Arts Pvt. Ltd. (JHSEO USA)</div>
              <div>• 2022-2023: Full-Stack Developer @ The BLUR</div>
              <div>• 2021-2022: Software Developer &amp; Trainer @ Shikharty Infotech</div>
            </div>
          );
          break;

        case "cv":
          onOpenCVModal();
          appendLog(
            <div className="text-emerald-400">
              &gt; Executing: Opening Executive CV Modal...
            </div>
          );
          break;

        case "contact":
          appendLog(
            <div>
              <div className="text-cyan-300">&gt; DIRECT INGESTION CHANNELS:</div>
              <div>Email: og.rajdip@gmail.com</div>
              <div>Location: Kolkata, India (Open to Remote / Hybrid / Travel / On-Site)</div>
            </div>
          );
          break;

        case "clear":
          clearConsole();
          break;

        default:
          appendLog(
            <div className="text-rose-400">
              &gt; Command &apos;{cmd}&apos; not recognized. Type &apos;help&apos; for options.
            </div>
          );
          break;
      }
    }
  };

  const clearConsole = () => {
    setLogs([
      {
        id: nextId.current++,
        content: (
          <div className="text-slate-500">
            &gt; CONSOLE CLEARED. Ready for commands. Type &apos;help&apos; for options.
          </div>
        ),
      },
    ]);
  };

  const pingMesh = () => {
    appendLog(
      <div className="text-cyan-400">&gt; PINGING GLOBAL EDGE MESH...</div>
    );
    setTimeout(() => {
      appendLog(
        <div>
          <div className="text-emerald-400">&gt; PING RESPONSES:</div>
          <div>us-east-1 (N. Virginia): 14ms [TTL 64]</div>
          <div>eu-central-1 (Frankfurt): 22ms [TTL 64]</div>
          <div>ap-south-1 (Mumbai): 8ms [TTL 64]</div>
          <div className="text-cyan-300 font-bold">
            &gt; STATUS: 0% packet loss. Sub-20ms edge latency confirmed.
          </div>
        </div>
      );
    }, 400);
  };

  const runAudit = () => {
    if (isAuditing) return;
    setIsAuditing(true);
    appendLog(
      <div className="text-violet-400">
        &gt; INITIATING SYNTHETIC CORE WEB VITALS AUDIT...
      </div>
    );

    const steps = [
      { msg: "> Measuring Largest Contentful Paint (LCP)...", delay: 300, color: "" },
      {
        msg: "> LCP benchmark: 0.94s [PASSED < 1.2s Target]",
        delay: 600,
        color: "text-emerald-400",
      },
      { msg: "> Testing Interaction to Next Paint (INP)...", delay: 900, color: "" },
      {
        msg: "> INP benchmark: 38ms [PASSED < 100ms Target]",
        delay: 1200,
        color: "text-emerald-400",
      },
      { msg: "> Calculating Cumulative Layout Shift (CLS)...", delay: 1500, color: "" },
      {
        msg: "> CLS score: 0.001 [PASSED < 0.1 Target]",
        delay: 1800,
        color: "text-emerald-400",
      },
      {
        msg: "> GOOGLE PAGESPEED AUDIT SCORE: 99 / 100 (OPTIMAL)",
        delay: 2100,
        color: "text-cyan-300 font-bold",
      },
    ];

    steps.forEach((step) => {
      setTimeout(() => {
        appendLog(
          <div className={step.color || "text-slate-300"}>{step.msg}</div>
        );
        if (step.delay === 2100) setIsAuditing(false);
      }, step.delay);
    });
  };

  return (
    <section
      id="terminal"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.06]"
    >
      <div className="scroll-slide-down flex flex-col md:flex-row md:items-end justify-between mb-10">
        <div>
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase font-semibold">
            Interactive Sandbox
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            Live Automation Console
          </h2>
        </div>

        {/* Console Actions */}
        <div className="flex flex-wrap gap-2.5 mt-4 md:mt-0">
          <button
            disabled={isAuditing}
            onClick={runAudit}
            className="px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition flex items-center gap-2 disabled:opacity-50"
          >
            <svg
              className="w-3.5 h-3.5"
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
            <span>Run Web Vitals Audit</span>
          </button>
          <button
            onClick={pingMesh}
            className="px-3.5 py-2 rounded-xl text-xs font-mono font-semibold bg-white/[0.05] text-slate-300 border border-white/[0.1] hover:bg-white/[0.1] transition"
          >
            Ping Edge Mesh
          </button>
          <button
            onClick={clearConsole}
            className="px-3.5 py-2 rounded-xl text-xs font-mono font-semibold bg-white/[0.05] text-slate-400 border border-white/[0.1] hover:text-white transition"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Terminal Window Component */}
      <div className="scroll-slide-down rounded-3xl border border-white/[0.1] bg-[#070A10]/95 backdrop-blur-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-white/[0.03] border-b border-white/[0.07]">
          <div className="flex items-center space-x-2.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
            <span className="text-xs font-mono text-slate-400 ml-3">
              rajdip-cloud-shell: v5.0 (zsh)
            </span>
          </div>
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            GLOBAL EDGE CONNECTED
          </span>
        </div>

        {/* Terminal Logs Stream */}
        <div
          ref={streamRef}
          className="p-6 font-mono text-xs sm:text-sm text-slate-300 space-y-2 h-72 overflow-y-auto bg-black/40"
        >
          {logs.map((log) => (
            <div key={log.id}>{log.content}</div>
          ))}
        </div>

        {/* Terminal Interactive Command Input */}
        <div className="px-6 py-3.5 bg-white/[0.02] border-t border-white/[0.07] flex items-center space-x-2 font-mono text-xs sm:text-sm">
          <span className="text-cyan-400 font-bold">rajdip@edge:~$</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type command (e.g. audit, ping, skills, whoami)..."
            className="w-full bg-transparent text-white focus:outline-none placeholder-slate-600 font-mono text-xs sm:text-sm"
          />
        </div>
      </div>
    </section>
  );
}
