"use client";

import { useState } from "react";
import Image from "next/image";
import { channels } from "@/data/channels";
import PlayIcon from "@/assets/icons/play.svg";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function LivePlayer() {
  const [active, setActive] = useState(channels?.[0]?.name);

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-[#0b101a]">
      <div className="relative aspect-video bg-[radial-gradient(ellipse_at_center,#131b29_0%,#0b101a_70%)]">
        <div className="absolute left-3 top-3 flex items-center gap-4 text-[11px]">
          <span className="flex items-center gap-1.5 rounded border border-line bg-bg/60 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-muted">
            <span className="size-1.5 rounded-full bg-muted" aria-hidden="true" />
            Off air
          </span>
          <p className="text-white/70">
            Watching: <span className="font-semibold text-white">{active}</span>
          </p>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <span className="flex size-14 items-center justify-center rounded-full border border-line bg-white/5">
            <PlayIcon className="size-5" aria-hidden="true" />
          </span>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            The live stream will appear here
          </p>
        </div>
      </div>

      <div className="border-t border-line p-3">
        <div className="mb-3 flex justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          <h2>Watch on</h2>
          <span>{channels?.length} feeds</span>
        </div>

        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
          {channels?.map((channel) => {
            const selected = channel?.name === active;
            return (
              <li key={channel?.name}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(channel?.name)}
                  className={`w-full rounded-md border p-1.5 transition-colors ${selected ? "border-brand-blue bg-brand-blue/10" : "border-line bg-surface hover:border-muted/50"} ${focusRing}`}
                >
                  <span className="flex h-10 items-center justify-center rounded border border-line bg-bg">
                    <Image src={channel?.logo} alt="" width={90} height={30} className="h-6 w-auto" />
                  </span>
                  <span
                    className={`mt-2 mb-1 flex items-center justify-center gap-1.5 text-[11px] ${selected ? "text-white" : "text-muted"}`}
                  >
                    <span className="size-1.5 rounded-full bg-muted" aria-hidden="true" />
                    {channel?.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
