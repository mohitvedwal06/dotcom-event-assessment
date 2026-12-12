import Image from "next/image";
import { news } from "@/data/news";
import ArrowIcon from "@/assets/icons/arrow.svg";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function NewsSection() {
  const [featured, ...rest] = news;
  const cards = rest?.slice(0, 2);
  const rows = rest?.slice(2);

  return (
    <section aria-labelledby="news-heading" className="mx-auto max-w-[1200px] px-4 pb-14 pt-6 md:px-6">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <h2
          id="news-heading"
          className="border-l-[3px] border-brand-blue pl-3.5 font-display text-2xl font-black uppercase leading-none"
        >
          News
        </h2>
        <a
          href="#"
          className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors hover:text-white/70 ${focusRing}`}
        >
          All news
          <ArrowIcon className="size-3" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,596fr)_minmax(0,532fr)]">
        <a href="#" className={`group block ${focusRing}`}>
          <div className="relative aspect-video overflow-hidden rounded-md lg:aspect-[4/3] border border-line bg-surface">
            <Image
              src={featured?.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="rounded border border-line bg-surface px-2 py-1 text-[10px] font-bold uppercase tracking-[0.15em]">
              News
            </span>
            <span className="text-[11px] text-muted">{featured?.date}</span>
          </div>
          <h3 className="mt-3 text-[26px] font-extrabold leading-tight group-hover:underline">{featured?.title}</h3>
        </a>

        <div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {cards?.map((item) => (
              <li key={item?.title}>
                <a href="#" className={`group block ${focusRing}`}>
                  <div className="relative aspect-[16/9] overflow-hidden rounded-md border border-line bg-surface">
                    <Image
                      src={item?.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#4a86cf]">News</p>
                  <h3 className="mt-1.5 text-sm font-bold leading-snug group-hover:underline">{item?.title}</h3>
                </a>
              </li>
            ))}
          </ul>

          <ul className="mt-4">
            {rows?.map((item) => (
              <li key={item?.title} className="border-t border-line last:border-b">
                <a href="#" className={`group flex items-center justify-between gap-5 py-3 ${focusRing}`}>
                  <span>
                    <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[#4a86cf]">News</span>
                    <span className="mt-1.5 block text-xs font-semibold leading-snug group-hover:underline">
                      {item?.title}
                    </span>
                  </span>
                  <span className="relative h-10 w-16 shrink-0 overflow-hidden rounded border border-line bg-surface">
                    <Image src={item?.image} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
