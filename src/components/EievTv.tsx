"use client";

import { useState } from "react";
import Image from "next/image";
import { videos } from "@/data/videos";
import YouTubePlayer from "@/components/YouTubePlayer";
import PlayIcon from "@/assets/icons/play.svg";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

const insetFocusRing =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-blue";

const placeholder = "bg-[linear-gradient(135deg,#2a3346_0%,#161e2c_55%,#0c111b_100%)]";

export default function EievTv() {
  const [activeIndex, setActiveIndex] = useState(0);
  const video = videos?.[activeIndex];

  return (
    <section aria-labelledby="eiev-tv-heading" className="mx-auto max-w-[1200px] px-4 pb-12 pt-6 md:px-6">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <h2
          id="eiev-tv-heading"
          className="border-l-[3px] border-live-red pl-3.5 font-display text-2xl font-black uppercase leading-none"
        >
          EIEV TV
        </h2>
        <a
          href="#"
          className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors hover:text-white/70 ${focusRing}`}
        >
          All videos
        </a>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[256px_minmax(0,1fr)]">
        <div className="order-last lg:relative lg:order-none">
          <div className="flex h-full flex-col lg:absolute lg:inset-0">
            <h3 className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">Playlist</h3>
            <ul className="grid min-h-0 flex-1 gap-2 overflow-y-auto sm:grid-cols-2 lg:flex lg:flex-col [scrollbar-color:var(--color-line)_transparent] [scrollbar-width:thin]">
              {videos?.map((item, index) => (
                <li key={item?.title} className="flex min-h-[62px] lg:flex-1">
                  <button
                    type="button"
                    aria-pressed={index === activeIndex}
                    onClick={() => setActiveIndex(index)}
                    className={`flex w-full items-center gap-3 rounded-md border bg-surface p-1.5 text-left transition-colors ${index === activeIndex ? "border-live-red" : "border-line hover:border-muted/50"} ${insetFocusRing}`}
                  >
                    <span
                      className={`relative flex h-12 w-[88px] shrink-0 items-center justify-center overflow-hidden rounded ${placeholder}`}
                    >
                      <Image
                        src={`https://i.ytimg.com/vi/${item?.youtubeId}/hqdefault.jpg`}
                        alt=""
                        fill
                        sizes="88px"
                        className="object-cover"
                      />
                      <PlayIcon className="relative size-4 text-white/90 drop-shadow" aria-hidden="true" />
                      <span className="absolute bottom-0.5 right-1 rounded-sm bg-black/60 px-0.5 text-[9px] font-bold">
                        {item?.duration}
                      </span>
                    </span>
                    <span dir="auto" className="line-clamp-2 text-xs font-bold leading-snug">
                      {item?.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">Now playing</h3>
          <div className={`relative aspect-video overflow-hidden rounded-lg border border-line ${placeholder}`}>
            <YouTubePlayer key={video?.youtubeId} videoId={video?.youtubeId} title={video?.title}>
              <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-live-red shadow-lg transition-transform group-hover:scale-105">
                <PlayIcon className="size-6" aria-hidden="true" />
              </span>
              <span className="absolute bottom-3 right-4 text-[11px] font-semibold drop-shadow">
                {video?.duration}
              </span>
            </YouTubePlayer>
          </div>

          <div className="mt-2.5 rounded-lg border border-line bg-surface px-4 py-4">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#4a86cf]">{video?.tag}</p>
            <p dir="auto" className="mt-1.5 text-[17px] font-bold">
              {video?.title}
            </p>
            <div className="mt-2 flex items-center gap-5 text-[10px] font-semibold uppercase tracking-[0.15em]">
              <span className="text-muted">EIEV TV · {video?.duration}</span>
              <a href="#" className={`text-white/80 hover:text-white ${focusRing}`}>
                Share
              </a>
              <a href="#" className={`text-white/80 hover:text-white ${focusRing}`}>
                More videos
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
