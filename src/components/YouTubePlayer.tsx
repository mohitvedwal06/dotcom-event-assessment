"use client";

import { useState } from "react";
import Image from "next/image";

const focusRing =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-blue";

type Props = { videoId: string; title: string; children: React.ReactNode };

// Shows the thumbnail first and only loads the YouTube iframe once the viewer presses play
export default function YouTubePlayer({ videoId, title, children }: Props) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="absolute inset-0 size-full"
      />
    );
  }

  return (
    <button
      type="button"
      aria-label={`Play ${title}`}
      onClick={() => setPlaying(true)}
      className={`group absolute inset-0 size-full text-left ${focusRing}`}
    >
      <Image
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(min-width: 1024px) 870px, 100vw"
        className="object-cover"
      />
      {children}
    </button>
  );
}
