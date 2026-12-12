import type { Metadata } from "next";
import Link from "next/link";
import RidersClipsBanner from "@/components/RidersClipsBanner";
import { clipRaces } from "@/data/ridersClips";
import ArrowIcon from "@/assets/icons/arrow.svg";

export const metadata: Metadata = {
  title: "Riders Clips – EIEV.TV",
  description: "Finisher clips from EIEV rides and the World Endurance Championship in the UAE.",
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function RidersClipsPage() {
  return (
    <main id="content" className="mx-auto max-w-[1200px] px-4 pb-16 pt-10 md:px-6">
      <div className="flex items-center gap-4">
        <Link
          href="/"
          className={`flex items-center gap-1.5 rounded border border-line bg-surface px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:border-muted/50 ${focusRing}`}
        >
          <ArrowIcon className="size-3 rotate-180" aria-hidden="true" />
          Back
        </Link>
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
            <li>
              <Link href="/" className={`hover:text-white ${focusRing}`}>
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/endurance" className={`hover:text-white ${focusRing}`}>
                Endurance
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white/85">
              Riders clips
            </li>
          </ol>
        </nav>
      </div>

      <h1 className="mt-5 text-[40px] font-extrabold leading-tight">Riders Clips</h1>
      <p className="mt-3 max-w-[570px] text-[15px] leading-relaxed text-white/70">
        Pick a race to open its clip library — onboard cameras, vet-gate work, crew and reaction straight after the
        finish.
      </p>

      <RidersClipsBanner />

      <section id="races" aria-labelledby="races-heading" className="mt-14 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
          <h2
            id="races-heading"
            className="border-l-[3px] border-brand-blue pl-3.5 font-display text-xl font-black uppercase leading-none"
          >
            EIEV Races
          </h2>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            Al Wathba · Season 2026/27
          </p>
        </div>

        <ul className="mt-5 space-y-3">
          {clipRaces?.map((race) => {
            const hasClips = Boolean(race?.clips);
            return (
              <li key={race?.title}>
                <a
                  href="#"
                  className={`group flex flex-wrap items-center gap-x-5 gap-y-3 rounded-lg border p-4 sm:flex-nowrap transition-colors ${hasClips ? "border-brand-blue/60 bg-[#0f1a2c]" : "border-line bg-surface hover:border-muted/50"} ${focusRing}`}
                >
                  <span
                    className={`flex h-[52px] w-16 shrink-0 flex-col items-center justify-center rounded-md ${hasClips ? "bg-brand-blue" : "border border-line bg-bg"}`}
                  >
                    <span className="text-xl font-extrabold leading-none">{race?.day}</span>
                    <span className="mt-1 text-[7px] font-bold uppercase tracking-[0.1em] text-white/80">
                      {race?.month}
                    </span>
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="inline-block rounded border border-[#8a6a2a] bg-[#3a2c12] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#e0a84a]">
                      {race?.tag}
                    </span>
                    <span className="mt-1.5 block text-[15px] font-bold group-hover:underline">{race?.title}</span>
                    <span className="mt-1 block text-[11px] text-muted">{race?.details}</span>
                  </span>

                  <span
                    className={`flex shrink-0 basis-full items-center gap-2 pl-[84px] text-[10px] sm:basis-auto sm:pl-0 font-bold uppercase tracking-[0.15em] ${hasClips ? "text-[#4a86cf]" : "text-muted"}`}
                  >
                    {hasClips ? `${race?.clips} clips` : "Upcoming"}
                    <ArrowIcon className="size-3" aria-hidden="true" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
