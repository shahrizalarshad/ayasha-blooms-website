"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatRM, type SiteProduct } from "@/lib/products";
import { CATALOG_URL } from "@/lib/site";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

type SignatureRailProps = {
  items: SiteProduct[];
  eyebrow: string;
  viewAllLabel: string;
  fromLabel: string;
  viewItemLabel: string;
  prevLabel: string;
  nextLabel: string;
};

export function SignatureRail({
  items,
  eyebrow,
  viewAllLabel,
  fromLabel,
  viewItemLabel,
  prevLabel,
  nextLabel,
}: SignatureRailProps) {
  const railRef = useRef<HTMLUListElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);

  const syncScrollState = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);

    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 272;
    const step = cardWidth + 20; // gap-5 = 20px
    const idx = Math.min(items.length - 1, Math.max(0, Math.round(el.scrollLeft / step)));
    setActiveIndex(idx);
  }, [items.length]);

  useEffect(() => {
    syncScrollState();
    window.addEventListener("resize", syncScrollState);
    return () => window.removeEventListener("resize", syncScrollState);
  }, [syncScrollState]);

  function scrollByCard(dir: -1 | 1) {
    const el = railRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 272;
    el.scrollBy({ left: dir * (cardWidth + 20), behavior: "smooth" });
  }

  const counterText = `${String(activeIndex + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;

  return (
    <div className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div className="flex items-baseline gap-4">
          <p className="label text-muted">{eyebrow}</p>
          <span className="label text-[10px] text-rose-ink">{counterText}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label={prevLabel}
              className="grid size-9 cursor-pointer place-items-center border border-plum/30 text-plum transition-colors hover:border-plum hover:bg-plum hover:text-blush disabled:cursor-not-allowed disabled:opacity-30"
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" className="size-4" aria-hidden="true">
                <path d="M13 4 7 10l6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label={nextLabel}
              className="grid size-9 cursor-pointer place-items-center border border-plum/30 text-plum transition-colors hover:border-plum hover:bg-plum hover:text-blush disabled:cursor-not-allowed disabled:opacity-30"
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" className="size-4" aria-hidden="true">
                <path d="m7 4 6 6-6 6" />
              </svg>
            </button>
          </div>

          <a
            href={CATALOG_URL}
            className="label group hidden items-center gap-3 text-plum transition-colors hover:text-plum-dark sm:inline-flex"
          >
            <span>{viewAllLabel}</span>
            <svg
              viewBox="0 0 24 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              className="h-3 w-6 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M0 6h22m-5-5 5 5-5 5" />
            </svg>
          </a>
        </div>
      </div>

      <ul
        ref={railRef}
        onScroll={syncScrollState}
        className="no-scrollbar -mx-4 mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:-mx-8 sm:px-8"
      >
        {items.map((p, i) => (
          <li key={p.slug} className="w-[244px] shrink-0 snap-start sm:w-[276px]">
            <a href={`${CATALOG_URL}/${p.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden border-[5px] border-paper bg-blush-deep shadow-[0_16px_34px_-18px_rgba(94,25,49,0.28)]">
                <Image
                  src={p.imageUrl!}
                  alt={p.name}
                  fill
                  sizes="(min-width: 640px) 276px, 244px"
                  className="photo-grade object-cover object-[50%_20%] transition duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="label absolute right-0 bottom-0 bg-paper/95 px-3 py-1.5 text-[9.5px] text-plum opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {viewItemLabel} →
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-2 border-b border-line/70 pb-3">
                <div className="min-w-0">
                  <p className="label text-[10px] text-muted">No. {ROMAN[i] ?? i + 1}</p>
                  <p className="display mt-1 truncate text-[1.45rem] leading-tight text-plum transition-colors group-hover:text-plum-dark">
                    {p.name}
                  </p>
                </div>
                <p className="display shrink-0 text-[1.2rem] font-semibold text-ink">
                  {p.priceFrom ? <span className="label mr-1 text-[9px] text-muted">{fromLabel}</span> : null}
                  {formatRM(p.price)}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-5 sm:hidden">
        <a href={CATALOG_URL} className="label inline-flex items-center gap-3 text-plum">
          <span>{viewAllLabel}</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
