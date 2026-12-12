import Image from "next/image";
import { tvNews } from "@/data/tvNews";
import ArrowIcon from "@/assets/icons/arrow.svg";
import NewsIcon from "@/assets/icons/news.svg";
import PlayIcon from "@/assets/icons/play.svg";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

const insetFocusRing =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-blue";

export default function TvNewsSidebar() {
  const [featured, ...rest] = tvNews;

  return (
    <aside aria-labelledby="tv-news-heading" className="lg:relative">
      <div className="flex h-full flex-col lg:absolute lg:inset-0">
        <div className="mb-3 flex items-center justify-between">
          <h2
            id="tv-news-heading"
            className="border-l-[3px] border-brand-blue pl-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em]"
          >
            EIEV TV News
          </h2>
          <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#2fbf71]">
            <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
            Updating
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-line bg-surface">
          <a
            href="#"
            className={`group block shrink-0 border-b border-line p-3.5 sm:grid sm:grid-cols-2 sm:items-center sm:gap-5 lg:block ${insetFocusRing}`}
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded border border-line bg-bg">
              <Image
                src={featured?.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 250px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 lg:mt-4">
              <h3 className="text-[17px] font-bold leading-snug group-hover:underline">{featured?.title}</h3>
              <p className="mt-2 text-[11px] text-muted">
                {featured?.date} · {featured?.label}
              </p>
            </div>
          </a>

          <ul className="min-h-0 flex-1 overflow-y-auto [scrollbar-color:var(--color-line)_transparent] [scrollbar-width:thin]">
            {rest?.map((item) => (
              <li key={item?.title} className="border-b border-line last:border-b-0">
                <a href="#" className={`group flex gap-2.5 p-3.5 ${insetFocusRing}`}>
                  <span className="relative flex h-8 w-[50px] shrink-0 items-center justify-center overflow-hidden rounded border border-line bg-bg">
                    <Image src={item?.image} alt="" fill sizes="50px" className="object-cover" />
                    <span className="absolute inset-0 bg-black/45" />
                    {item?.video ? (
                      <PlayIcon className="relative size-3.5" aria-hidden="true" />
                    ) : (
                      <NewsIcon className="relative size-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <span>
                    <span className="line-clamp-2 text-[12px] font-semibold leading-snug group-hover:underline">
                      {item?.title}
                    </span>
                    <span className="mt-1 block text-[10px] text-muted">
                      {item?.date} · {item?.label}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#"
          className={`mt-2.5 flex h-[34px] items-center justify-center gap-2 rounded-md border border-line bg-surface text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:border-muted/50 ${focusRing}`}
        >
          All EIEV TV news
          <ArrowIcon className="size-3" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
