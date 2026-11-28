"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Lang } from "@/lib/dict";

type NavLink = { href: string; label: string };

type MobileMenuProps = {
  lang: Lang;
  links: NavLink[];
  menuLabel: string;
  closeLabel: string;
  shopLabel: string;
  shopHref: string;
  waHref: string;
  waLabel: string;
  waDisplay: string;
  instagramHref: string;
  instagramHandle: string;
  locationLabel: string;
};

export function MobileMenu({
  lang,
  links,
  menuLabel,
  closeLabel,
  shopLabel,
  shopHref,
  waHref,
  waLabel,
  waDisplay,
  instagramHref,
  instagramHandle,
  locationLabel,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={menuLabel}
        aria-expanded={open}
        className="grid size-10 cursor-pointer place-items-center border border-plum/30 text-plum transition-colors hover:border-plum hover:bg-plum hover:text-blush"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="size-5" aria-hidden="true">
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={menuLabel}
            className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col bg-plum text-blush"
          >
            {/* Subtle inner atelier frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-rose-soft/20"
            />

            {/* Top bar */}
            <div className="relative flex h-16 items-center justify-between border-b border-rose-soft/15 px-6">
              <div className="flex items-center gap-2.5 leading-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/logo-mark.svg" alt="" aria-hidden="true" className="size-8 shrink-0" />
                <div className="flex flex-col leading-none">
                  <span className="display text-[1.4rem] tracking-[0.04em] text-blush">Ayasha</span>
                  <span className="mt-0.5 inline-block rounded-[2px] bg-[#E5B74B] px-1.5 py-[1.5px] font-sans text-[8px] font-bold tracking-[0.28em] text-[#611237] uppercase">
                    Blooms
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="label flex items-center gap-2 text-[10px]">
                  {(["en", "ms"] as const).map((l, i) => (
                    <span key={l} className="flex items-center gap-2">
                      {i > 0 ? <span aria-hidden="true" className="text-rose-soft/40">/</span> : null}
                      <a
                        href={l === "ms" ? "/ms" : "/"}
                        hrefLang={l}
                        aria-current={l === lang ? "page" : undefined}
                        className={l === lang ? "text-blush underline underline-offset-4" : "text-rose-soft/75 hover:text-blush"}
                      >
                        {l === "ms" ? "BM" : "EN"}
                      </a>
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={closeLabel}
                  className="grid size-10 cursor-pointer place-items-center border border-rose-soft/35 text-blush transition-colors hover:bg-blush hover:text-plum"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="size-5" aria-hidden="true">
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Editorial numbered navigation */}
            <nav aria-label={menuLabel} className="relative flex flex-1 flex-col justify-center px-8 py-6">
              <ul className="divide-y divide-rose-soft/15 border-y border-rose-soft/15">
                {links.map((l, idx) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-4 transition-colors hover:text-rose-soft"
                    >
                      <span className="display text-[2rem] leading-none text-blush">{l.label}</span>
                      <span className="label text-[10px] text-rose-soft/75">0{idx + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid gap-3">
                <a
                  href={shopHref}
                  onClick={() => setOpen(false)}
                  className="label inline-flex h-12 w-full items-center justify-center gap-3 bg-blush px-7 text-plum transition-colors hover:bg-paper"
                >
                  <span>{shopLabel}</span>
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="label inline-flex h-12 w-full items-center justify-center gap-3 border border-rose-soft/40 px-7 text-blush transition-colors hover:border-blush hover:bg-blush/10"
                >
                  <span>{waLabel} · {waDisplay}</span>
                </a>
              </div>
            </nav>

            {/* Studio colophon */}
            <div className="relative flex items-center justify-between border-t border-rose-soft/15 px-8 py-4 text-[10px]">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/mascot-seal.png"
                  alt=""
                  aria-hidden="true"
                  className="size-9 shrink-0 rounded-full drop-shadow-sm"
                />
                <span className="label text-[10px] text-rose-soft/80">{locationLabel}</span>
              </div>
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="label text-[10px] text-blush hover:underline"
              >
                @{instagramHandle}
              </a>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
