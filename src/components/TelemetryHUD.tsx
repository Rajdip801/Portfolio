"use client";

import { useEffect, useState } from "react";

export default function TelemetryHUD() {
  const [fps, setFps] = useState("60.0");

  useEffect(() => {
    let lastTime = performance.now();
    let frameCount = 0;
    let animId: number;

    function loop(now: number) {
      animId = requestAnimationFrame(loop);
      frameCount++;
      if (now - lastTime >= 1000) {
        setFps(frameCount.toFixed(1));
        frameCount = 0;
        lastTime = now;
      }
    }

    animId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="fixed bottom-5 left-5 z-30 hidden sm:flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-[#05070B]/85 border border-white/[0.1] backdrop-blur-md text-[11px] font-mono text-slate-300 shadow-xl pointer-events-none select-none">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
      <span className="text-emerald-400 font-bold tracking-tight">
        {fps} FPS
      </span>
      <span className="text-slate-600">•</span>
      <span className="text-cyan-300 font-medium">Torus Vortex Engine</span>
      <span className="text-slate-600">•</span>
      <span className="text-slate-400">Edge Mesh Online</span>
    </div>
  );
}
