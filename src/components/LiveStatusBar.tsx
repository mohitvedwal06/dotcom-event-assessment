"use client";

import { useEffect, useState } from "react";

function currentTime() {
  return new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

export default function LiveStatusBar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setTime(currentTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="border-b border-line bg-[#0b111b]">
      <div className="mx-auto flex h-[57px] max-w-[1200px] items-center justify-end gap-5 px-4 md:px-6">
        <span className="flex items-center gap-1.5 rounded border border-brand-blue/50 bg-brand-blue/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#6f9bd6]">
          <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
          Off air
        </span>
        <p className="flex items-center gap-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">My time</span>
          <time className="min-w-[42px] text-[15px] font-bold tabular-nums">{time}</time>
        </p>
      </div>
    </div>
  );
}
