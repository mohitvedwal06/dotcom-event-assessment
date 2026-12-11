import Image from "next/image";
import Link from "next/link";
import { footerColumns } from "@/data/navigation";
import ExternalIcon from "@/assets/icons/external.svg";
import RaceAlertsForm from "@/components/RaceAlertsForm";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-[#0b0f18]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 md:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.4fr]">
          <div className="sm:col-span-2 lg:col-span-1">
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

          <div className="sm:col-span-2 lg:col-span-1">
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
    </footer>
  );
}
