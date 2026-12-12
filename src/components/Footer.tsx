import Image from "next/image";
import Link from "next/link";
import { footerColumns } from "@/data/navigation";
import { mainPartners, partners } from "@/data/partners";
import ExternalIcon from "@/assets/icons/external.svg";
import RaceAlertsForm from "@/components/RaceAlertsForm";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function Footer() {
  return (
    <footer>
      <Partners />

      <div className="border-t border-line bg-[#0b0f18]">
        <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.4fr]">
            <div className="col-span-2 md:col-span-3 lg:col-span-1">
              <Link href="/" className={`inline-block ${focusRing}`}>
                <Image
                  src="/images/logos/logo-eievtv.png"
                  alt="EIEV.TV"
                  width={120}
                  height={38}
                  className="h-auto w-[120px]"
                />
              </Link>
              <p className="mt-5 max-w-[260px] text-sm leading-relaxed text-muted">
                The digital home of equestrian sports — live racing, results and
                storytelling from the Emirates and beyond.
              </p>
            </div>

            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-[11px] font-bold uppercase tracking-[0.2em]">
                  {column.title}
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className={`inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-white ${focusRing}`}
                      >
                        {link.label}
                        {link.external && (
                          <ExternalIcon className="size-[11px]" aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="col-span-2 md:col-span-3 lg:col-span-1">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.2em]">
                Race alerts
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                Start lists, live links and results, the morning of every ride.
              </p>
              <RaceAlertsForm />
            </div>
          </div>

          <div className="mt-12 border-t border-line pt-6">
            <p className="text-xs text-muted">© 2026 EIEV.TV. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Partners() {
  return (
    <section aria-labelledby="partners-heading">
      <div className="mx-auto max-w-[1280px] px-4 pb-10 pt-12 md:px-6">
        <h2 id="partners-heading" className="font-display text-[26px] font-black uppercase leading-none">
          Our partners
        </h2>
        <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-x-16 sm:gap-y-8">
          {mainPartners?.map((partner) => (
            <li key={partner?.name}>
              <Image
                src={partner?.logo}
                alt={partner?.name}
                width={partner?.width}
                height={partner?.height}
                className="h-[52px] w-auto sm:h-[72px]"
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line bg-surface">
        <ul className="mx-auto grid max-w-[1280px] grid-cols-3 items-center gap-x-4 gap-y-7 px-4 py-9 sm:grid-cols-4 sm:gap-x-6 md:px-6 lg:grid-cols-6">
          {partners?.map((partner) => (
            <li key={partner?.name} className="flex justify-center">
              <Image
                src={partner?.logo}
                alt={partner?.name}
                width={partner?.width}
                height={partner?.height}
                className="h-auto max-h-12 w-auto max-w-[84px] sm:max-h-16 sm:max-w-[110px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
