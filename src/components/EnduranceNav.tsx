"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Rules", href: "#" },
  { label: "Events", href: "#" },
  { label: "World ranking", href: "#" },
  { label: "Riders clips", href: "/endurance/riders-clips" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function EnduranceNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Endurance" className="border-b border-line bg-[#0b111b]">
      <div className="mx-auto flex h-[50px] max-w-[1200px] items-center gap-6 overflow-x-auto px-4 md:px-6">
        <span className="shrink-0 border-r border-line pr-6 text-[11px] font-bold uppercase tracking-[0.2em] text-[#4a86cf]">
          Endurance
        </span>
        <ul className="flex h-full items-center gap-6">
          {links?.map((link) => {
            const active = link?.href === pathname;
            return (
              <li key={link?.label} className="h-full">
                <Link
                  href={link?.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex h-full items-center whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors hover:text-white ${active ? "text-white" : "text-white/65"} ${focusRing}`}
                >
                  {link?.label}
                  {active && <span className="absolute inset-x-0 bottom-3 h-0.5 bg-brand-blue" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
