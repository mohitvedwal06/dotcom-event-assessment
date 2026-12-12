"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav, socialLinks } from "@/data/navigation";
import CloseIcon from "@/assets/icons/close.svg";
import ExternalIcon from "@/assets/icons/external.svg";
import FacebookIcon from "@/assets/icons/facebook.svg";
import InstagramIcon from "@/assets/icons/instagram.svg";
import MenuIcon from "@/assets/icons/menu.svg";
import SearchIcon from "@/assets/icons/search.svg";
import TiktokIcon from "@/assets/icons/tiktok.svg";
import XIcon from "@/assets/icons/x.svg";
import YoutubeIcon from "@/assets/icons/youtube.svg";

const socialIcons: { [label: string]: typeof XIcon } = {
  Instagram: InstagramIcon,
  YouTube: YoutubeIcon,
  Facebook: FacebookIcon,
  TikTok: TiktokIcon,
  X: XIcon,
};

const focusRing = 
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }

  useEffect(() => {
    if (!menuOpen) return;

    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky -top-[35px] z-50 bg-bg">
      <div className="border-b border-line">
        <div className="mx-auto flex h-[34px] max-w-[1360px] items-center justify-end px-4 md:justify-between md:px-6">
          <p className="hidden text-[11px] uppercase tracking-[0.2em] text-muted md:block">
            The digital home of equestrian sports
          </p>
          <ul className="flex items-center gap-[7px]">
            {socialLinks?.map((link) => {
              const Icon = socialIcons?.[link?.label];
              return (
                <li key={link?.label}>
                  <a
                    href={link?.href}
                    aria-label={`EIEV on ${link?.label}`}
                    target={link?.external ? "_blank" : undefined}
                    rel={link?.external ? "noopener noreferrer" : undefined}
                    className={`flex size-6 items-center justify-center rounded border border-line text-white transition-colors hover:border-muted ${focusRing}`}
                  >
                    <Icon className="size-3" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-b border-line">
        <div className="mx-auto flex h-[68px] max-w-[1360px] items-center px-4 md:px-6">
          <Logo />

          <nav aria-label="Main" className="ml-5 hidden h-full shrink-0 xl:block">
            <ul className="flex h-full items-center gap-4 2xl:gap-[18px]">
              {mainNav?.map((link) => {
                const active = isActive(link?.href, pathname);
                return (
                  <li key={link?.label} className="h-full">
                    <a
                      href={link?.href}
                      aria-current={active ? "page" : undefined}
                      target={link?.external ? "_blank" : undefined}
                      rel={link?.external ? "noopener noreferrer" : undefined}
                      className={`relative flex h-full items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors hover:text-white ${active ? "text-white" : "text-white/70"} ${focusRing}`}
                    >
                      {link?.label}
                      {link?.external && <ExternalIcon className="size-[11px]" aria-hidden="true" />}
                      {active && <span className="absolute inset-x-0 bottom-0 h-[3px] bg-brand-blue" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2.5 pl-4">
            <a
              href="#"
              lang="ar"
              className={`hidden h-10 items-center rounded-md border border-line bg-surface px-3 text-[13px] transition-colors hover:border-muted md:flex ${focusRing}`}
            >
              العربية
            </a>
            <button
              type="button"
              aria-label="Search"
              className={`hidden size-10 items-center justify-center rounded-md border border-line bg-surface transition-colors hover:border-muted md:flex ${focusRing}`}
            >
              <SearchIcon className="size-4" aria-hidden="true" />
            </button>
            <a
              href="#live"
              className={`flex h-9 items-center gap-2 rounded-md bg-live-red px-3 text-xs font-bold uppercase tracking-[0.08em] transition-colors hover:bg-[#b81b31] md:h-10 md:px-5 md:text-[13px] ${focusRing}`}
            >
              <span className="size-1.5 rounded-full bg-white" aria-hidden="true" />
              Watch live
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
              className={`flex size-10 items-center justify-center rounded-md border border-line bg-surface xl:hidden ${focusRing}`}
            >
              <MenuIcon className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 overflow-y-auto bg-bg xl:hidden"
        >
          <div className="flex h-[68px] items-center justify-between border-b border-line px-4 md:px-6">
            <Logo />
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className={`flex size-10 items-center justify-center rounded-md border border-line bg-surface ${focusRing}`}
            >
              <CloseIcon className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Main" className="px-4 md:px-6">
            <ul>
              {mainNav?.map((link) => {
                const active = isActive(link?.href, pathname);
                return (
                  <li key={link?.label} className="border-b border-line">
                    <a
                      href={link?.href}
                      aria-current={active ? "page" : undefined}
                      target={link?.external ? "_blank" : undefined}
                      rel={link?.external ? "noopener noreferrer" : undefined}
                      onClick={closeMenu}
                      className={`flex min-h-12 items-center gap-2 py-3 text-sm font-semibold uppercase tracking-[0.08em] ${active ? "text-white" : "text-white/70"} ${focusRing}`}
                    >
                      {link?.label}
                      {link?.external && <ExternalIcon className="size-3" aria-hidden="true" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex gap-2.5 px-4 py-6 md:px-6">
            <a
              href="#"
              lang="ar"
              onClick={closeMenu}
              className={`flex h-12 flex-1 items-center justify-center rounded-md border border-line bg-surface text-sm ${focusRing}`}
            >
              العربية
            </a>
            <button
              type="button"
              aria-label="Search"
              className={`flex size-12 items-center justify-center rounded-md border border-line bg-surface ${focusRing}`}
            >
              <SearchIcon className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <Link href="/" className={`shrink-0 ${focusRing}`}>
      <Image
        src="/images/logos/logo-eievtv.png"
        alt="EIEV.TV"
        width={115}
        height={37}
        preload
        className="h-auto w-[115px]"
      />
    </Link>
  );
}

function isActive(href: string, pathname: string) {
  if (href === "/" || !href.startsWith("/")) return href === pathname;
  return pathname.startsWith(href);
}
