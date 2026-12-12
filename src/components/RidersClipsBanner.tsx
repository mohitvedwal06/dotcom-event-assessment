import Image from "next/image";
import PlayFilledIcon from "@/assets/icons/play-filled.svg";

const photo = "/images/riders-clips/riders-clips-banner.jpg";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function RidersClipsBanner() {
  return (
    <section aria-label="Riders clips" className="relative mt-8 overflow-hidden rounded-lg border border-line bg-bg">
      <Image src={photo} alt="" fill sizes="1200px" className="object-cover blur-[2px] grayscale" />
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(14,22,34,0.94)_0%,rgba(18,28,42,0.86)_55%,rgba(14,22,34,0.9)_100%)]" />

      <div className="absolute inset-y-0 right-0 hidden w-[56%] [clip-path:polygon(12.5%_0,100%_0,100%_100%,0_100%)] lg:block">
        <Image
          src={photo}
          alt="Rider on a grey horse"
          fill
          sizes="(min-width: 1024px) 650px, 0px"
          className="object-cover object-[65%_center]"
        />
      </div>

      {/* Headline sizes use cqw so they always fit the width of the text panel */}
      <div className="@container relative px-6 py-10 sm:px-12 lg:w-[52%] lg:py-12">
        <div className="flex items-center gap-4">
          <Image
            src="/images/logos/logo-eievtv.png"
            alt="EIEV.TV"
            width={110}
            height={35}
            className="h-auto w-[110px] brightness-0 invert"
          />
          <span className="h-7 w-px bg-white/40" aria-hidden="true" />
          <span className="text-lg font-semibold uppercase tracking-[0.06em]">Riders clips</span>
        </div>

        <h2 className="mt-10 uppercase">
          <span className="block text-[6cqw] font-semibold leading-none tracking-[0.06em]">This is for</span>
          <span className="mt-[1cqw] block font-display text-[24cqw] font-black italic leading-[0.9] text-[#f2b632]">
            You.
          </span>
          <span className="mt-[4cqw] block text-[6cqw] font-semibold leading-none tracking-[0.06em]">This is for</span>
          <span className="mt-[1.5cqw] block font-display text-[12.5cqw] font-black italic leading-[0.9] text-[#f3ead8]">
            Endurance.
          </span>
        </h2>

        <p className="mt-7 max-w-[420px] text-base leading-relaxed text-white/90 sm:text-[17px]">
          Finisher clips from EIEV rides and the World Endurance Championship in the UAE.
        </p>

        <a
          href="#races"
          className={`mt-7 flex w-fit items-center gap-3 rounded-md bg-[#f3ead8] px-5 py-3 text-sm font-bold uppercase tracking-[0.04em] text-[#14202f] transition-colors hover:bg-white ${focusRing}`}
        >
          <PlayFilledIcon className="size-4" aria-hidden="true" />
          Watch your clip
        </a>
      </div>
    </section>
  );
}
