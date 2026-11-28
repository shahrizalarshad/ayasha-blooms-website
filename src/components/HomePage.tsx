import Image from "next/image";
import { dict, fill, type Lang } from "@/lib/dict";
import { formatRM, getProducts, getSettings, type SiteProduct } from "@/lib/products";
import {
  APP_URL,
  CATALOG_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  STUDIO_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "@/lib/site";

function PeonyMark({ className = "w-[56%] opacity-55" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      className={className}
      aria-hidden="true"
    >
      <path d="M30 34c-9 0-15-5-15-12 4 2 7 1 9-2-1 5 2 8 6 8s7-3 6-8c2 3 5 4 9 2 0 7-6 12-15 12z" />
      <path d="M22 22c0-6 4-10 8-10s8 4 8 10M26 18c1-3 2-4 4-4s3 1 4 4" />
      <path d="M30 34v20M30 44c-5-1-8-4-9-8M30 48c5-1 8-4 9-8" />
    </svg>
  );
}

function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WhatsAppIcon({ className = "size-[17px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

function InstagramIcon({ className = "size-[17px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CubeIcon({ className = "size-[17px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" strokeLinejoin="round" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Signature 3-layer Botanical Specimen Poster Plate:
 * 1. Dusty-rose offset backdrop rectangle
 * 2. Deep wine vertical spine with vertical uppercase Cormorant title + line-art peony
 * 3. Matted warm-parchment photo frame with subtle sepia film grade
 */
function PosterPlate({
  imageUrl,
  alt,
  band,
  priority = false,
  href,
}: {
  imageUrl: string | null;
  alt: string;
  band: string;
  priority?: boolean;
  href?: string;
}) {
  const inner = (
    <div className="poster-plate group">
      <div className="poster-plate-block" aria-hidden="true" />
      <div className="poster-plate-band" aria-hidden="true">
        <span className="poster-plate-band-text">{band}</span>
        <PeonyMark className="w-[56%] opacity-55" />
      </div>
      <div className="poster-plate-frame">
        <div className="relative size-full overflow-hidden bg-paper-2">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={alt}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 44vw, (min-width: 640px) 75vw, 90vw"
              className="poster-plate-img object-cover transition duration-500 group-hover:scale-[1.025]"
            />
          ) : (
            <div className="grid size-full place-items-center text-wine/35">
              <PeonyMark className="w-24" />
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (!href) return inner;
  return (
    <a href={href} className="block" aria-label={alt}>
      {inner}
    </a>
  );
}

function Multiline({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, idx) => (
        <span key={idx}>
          {line}
          {idx < lines.length - 1 ? <br /> : null}
        </span>
      ))}
    </>
  );
}

function slugifyId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type CategoryGroup = {
  id: string;
  name: string;
  items: SiteProduct[];
};

function localizeCategory(name: string, id: string, lang: Lang, t: (typeof dict)[Lang]): string {
  if (lang === "en") return name;
  if (id === "bouquets") return t.nav.bouquets;
  if (id === "flower-boxes") return t.nav.boxes;
  return name;
}

const MS_FACT_LABELS: Record<string, string> = {
  style: "Gaya",
  wrap: "Pembalut",
  box: "Kotak",
  colours: "Warna",
  colors: "Warna",
  "choose from": "Pilihan",
  "add-on": "Tambahan",
  roses: "Ros",
};

function localizeFactLabel(label: string, lang: Lang): string {
  if (lang === "en") return label;
  return MS_FACT_LABELS[label.toLowerCase()] ?? label;
}

function groupProducts(products: SiteProduct[], fallbackName: string): CategoryGroup[] {
  const map = new Map<string, SiteProduct[]>();
  for (const p of products) {
    const key = p.category?.trim() || fallbackName;
    const list = map.get(key) ?? [];
    list.push(p);
    map.set(key, list);
  }
  return Array.from(map.entries()).map(([name, items]) => ({
    id: slugifyId(name) || "collection",
    name,
    items,
  }));
}

export async function HomePage({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const vars = { n: settings.leadDays, p: settings.depositPercent };
  const minPrice = products.length ? Math.min(...products.map((p) => p.price)) : 100;

  // Prefer the signature Petite Flower Box for the cover plate (matching the reference lookbook), else first product with photo.
  const heroProduct =
    products.find((p) => p.slug === "petite-flower-box" && p.imageUrl) ??
    products.find((p) => p.imageUrl) ??
    null;

  const groups = groupProducts(products, t.collection.eyebrow);
  const waGeneral = whatsappLink(t.contact.waMessage);
  const waCustom = whatsappLink(t.contact.waCustomMessage);
  const home = lang === "ms" ? "/ms" : "/";

  const LangToggle = ({ compact = false }: { compact?: boolean }) => (
    <nav
      aria-label={t.nav.langLabel}
      className="inline-flex items-center border border-rule bg-paper font-label text-[11px] font-medium tracking-[0.18em] uppercase"
    >
      {(["en", "ms"] as const).map((l) => (
        <a
          key={l}
          href={l === "ms" ? "/ms" : "/"}
          hrefLang={l}
          aria-current={l === lang ? "page" : undefined}
          className={`transition-colors ${compact ? "px-2 py-1" : "px-2.5 py-1.5"} ${
            l === lang ? "bg-wine text-paper" : "text-muted hover:text-wine"
          }`}
        >
          {l === "ms" ? "BM" : "EN"}
        </a>
      ))}
    </nav>
  );

  // Build section nav anchors from live categories + editorial sections
  const navItems: { href: string; label: string }[] = [
    ...groups.slice(0, 2).map((g) => ({
      href: `#${g.id}`,
      label:
        g.id === "bouquets"
          ? t.nav.bouquets
          : g.id === "flower-boxes"
            ? t.nav.boxes
            : g.name,
    })),
    ...(groups.length === 0 ? [{ href: "#collection", label: t.nav.collection }] : []),
    { href: "#studio", label: t.nav.studio },
    { href: "#custom", label: t.nav.custom },
    { href: "#how", label: t.nav.how },
    { href: "#faq", label: t.nav.faq },
    { href: "#contact", label: t.nav.contact },
  ];

  let runningNo = 0;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-wine focus:px-4 focus:py-2 focus:font-label focus:text-xs focus:tracking-[0.18em] focus:text-paper focus:uppercase"
      >
        {t.nav.skip}
      </a>

      {/* ─────────────────────────────────────────────────────────────────
          MAGAZINE COVER HERO (Editorial Botanical Specimen Poster)
         ───────────────────────────────────────────────────────────────── */}
      <header className="page pt-[22px] sm:pt-[34px]">
        {/* Top Metadata Bar */}
        <div className="flex items-start justify-between gap-4">
          <a href={home} className="ed-label block hover:text-wine">
            {t.hero.topLeftLine1}
            <br />
            {t.hero.topLeftLine2}
            <span className="ed-dash" />
          </a>

          <div className="flex items-center gap-3 sm:gap-5">
            <span className="font-display text-[20px] font-medium text-ink sm:text-[22px]">
              {t.hero.issueNo}
            </span>
            <LangToggle />
          </div>
        </div>

        {/* Giant Editorial Masthead */}
        <h1 className="mt-4 text-center font-display text-[clamp(74px,17.5vw,212px)] leading-[0.86] font-semibold tracking-[0.02em] text-wine uppercase sm:mt-[22px]">
          Ayasha
        </h1>

        {/* 3-Column Poster Grid (Left Rail · Center Specimen Plate · Right Spec Sheet) */}
        <div className="relative mt-2 grid grid-cols-2 gap-x-5 gap-y-5 md:mt-[-6px] md:grid-cols-[175px_1fr_195px] md:gap-7">
          {/* Left Editorial Rail */}
          <div className="order-1 md:order-none">
            <div className="ed-label">
              <Multiline text={t.hero.sideTop} />
            </div>
            <span className="ed-dash mb-3.5" />

            <div className="ed-label mt-5 md:mt-[140px]">
              <Multiline text={t.hero.sideGapLabel} />
            </div>
            <span className="ed-dash mb-3.5" />
            <p className="max-w-[21ch] text-[15.5px] leading-[1.5] text-ink">
              {t.hero.sideGapBody}
            </p>
          </div>

          {/* Center Hero Specimen Plate */}
          <div className="order-[-1] col-span-2 mx-auto w-full max-w-[460px] md:order-none md:col-span-1 md:max-w-none">
            <PosterPlate
              imageUrl={heroProduct?.imageUrl ?? null}
              alt={heroProduct?.name ?? "Ayasha Blooms signature brick arrangement"}
              band="BLOOMS"
              priority
              href={heroProduct ? `${CATALOG_URL}/${heroProduct.slug}` : CATALOG_URL}
            />
          </div>

          {/* Right Editorial Spec Sheet */}
          <div className="order-2 flex flex-col gap-[2px] md:order-none md:pt-[270px]">
            <div className="ed-label">{t.hero.specBased}</div>
            <div className="mb-[2px] text-[15.5px] leading-[1.35]">{t.hero.specBasedValue}</div>
            <span className="ed-dash-sm" />

            <div className="ed-label">{t.hero.specPreorder}</div>
            <div className="mb-[2px] text-[15.5px] leading-[1.35]">
              {fill(t.hero.specPreorderValue, vars)}
            </div>
            <span className="ed-dash-sm" />

            <div className="ed-label">{t.hero.specPickup}</div>
            <div className="mb-[2px] text-[15.5px] leading-[1.35]">{t.hero.specPickupValue}</div>
            <span className="ed-dash-sm" />

            <div className="ed-label">{t.hero.specDelivery}</div>
            <div className="mb-[2px] text-[15.5px] leading-[1.35]">{t.hero.specDeliveryValue}</div>
            <span className="ed-dash-sm" />

            <div className="ed-label">{t.hero.specDeposit}</div>
            <div className="mb-[2px] text-[15.5px] leading-[1.35]">
              {fill(t.hero.specDepositValue, vars)}
            </div>
            <span className="ed-dash-sm" />

            <div className="ed-label">{t.hero.specPrices}</div>
            <div className="mb-[2px] font-display text-[20px] font-semibold text-wine">
              {fill(t.hero.fromPrice, { price: formatRM(minPrice) })}
            </div>
          </div>
        </div>

        {/* Centered Editorial Tagline, Lead Copy, Primary Actions & Bordered Pre-Order Notice */}
        <div className="pt-8 text-center">
          <p className="font-display text-[24px] font-semibold tracking-[0.12em] text-wine uppercase sm:text-[28px]">
            {t.hero.taglineBig}
          </p>
          <p className="mt-2 font-label text-[11px] tracking-[0.24em] text-wine uppercase">
            {t.hero.taglineSmall}
          </p>
          <p className="mx-auto mt-4 max-w-[52ch] text-[17.5px] leading-[1.58] text-ink/90 sm:text-[19px]">
            {t.hero.lead}
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={CATALOG_URL} className="btn-editorial w-full sm:w-auto">
              <span>{t.hero.primary}</span>
              <Arrow />
            </a>
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-outline w-full sm:w-auto"
            >
              <WhatsAppIcon />
              <span>{t.hero.secondary}</span>
            </a>
          </div>

          <div className="mx-auto mt-7 flex max-w-[660px] flex-wrap items-center justify-center gap-x-[18px] gap-y-2 border border-wine px-[22px] py-[14px] text-center">
            <span className="ed-label bg-wine px-[10px] py-[4px] !text-paper">
              {t.hero.noticeLabel}
            </span>
            <p className="text-[16.5px] sm:text-[17px]">
              {t.hero.noticeBefore}{" "}
              <strong className="font-semibold text-wine">
                {fill(t.hero.noticeBold, vars)}
              </strong>{" "}
              {t.hero.noticeAfter}
            </p>
          </div>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────────
          STICKY EDITORIAL SECTION NAVIGATION (Below Hero, Reference Style)
         ───────────────────────────────────────────────────────────────── */}
      <nav
        aria-label="Catalogue sections"
        className="sticky top-0 z-40 mt-10 border-y border-rule bg-paper/95 backdrop-blur-xs"
      >
        <div className="page no-scrollbar flex flex-nowrap items-center justify-start gap-x-6 overflow-x-auto py-3 sm:flex-wrap sm:justify-center sm:gap-x-8 sm:gap-y-1.5 sm:py-3.5">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 font-label text-[11.5px] font-medium tracking-[0.2em] text-wine uppercase transition-colors hover:border-wine sm:text-[12px]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={CATALOG_URL}
            className="shrink-0 whitespace-nowrap border-b border-wine py-1 font-label text-[11.5px] font-semibold tracking-[0.2em] text-wine-deep uppercase transition-colors hover:text-wine"
          >
            {t.nav.order} →
          </a>
        </div>
      </nav>

      <main id="main">
        {/* ───────────────────────────────────────────────────────────────
            WHY BRICK BLOOMS (Hairline-Divided 3-Column Editorial Band)
           ─────────────────────────────────────────────────────────────── */}
        <section className="page pt-14 sm:pt-18">
          <div className="grid gap-y-8 border-y border-rule py-10 md:grid-cols-3 md:divide-x md:divide-rule">
            {t.why.items.map((item, idx) => (
              <div
                key={item.title}
                className={`${idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"}`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-[28px] font-medium text-rose">
                    0{idx + 1}
                  </span>
                  <h2 className="font-label text-[12px] font-medium tracking-[0.2em] text-wine uppercase">
                    {item.title}
                  </h2>
                </div>
                <p className="mt-2.5 text-[16.5px] leading-[1.55] text-ink/90">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────
            THE COLLECTION — ALTERNATING EDITORIAL SPECIMEN PLATES
           ─────────────────────────────────────────────────────────────── */}
        <div id="collection" className="page">
          {groups.length > 0 ? (
            groups.map((group, gIdx) => {
              const colNo = String(gIdx + 1).padStart(2, "0");
              const colLabelPrefix = lang === "ms" ? "Koleksi" : "Collection";
              const groupTitle = localizeCategory(group.name, group.id, lang, t);
              const colBlurb =
                group.id === "bouquets"
                  ? t.collection.bouquetsBlurb
                  : group.id === "flower-boxes"
                    ? t.collection.boxesBlurb
                    : t.collection.defaultBlurb;

              return (
                <section key={group.id} id={group.id} className="pt-16 sm:pt-20">
                  {/* Editorial Collection Header */}
                  <div className="grid items-end gap-5 border-b border-rule pb-[18px] md:grid-cols-[1fr_auto]">
                    <div>
                      <div className="ed-label mb-2 text-muted">
                        {colLabelPrefix} {colNo} — {groupTitle}
                      </div>
                      <h2 className="font-display text-[clamp(48px,9vw,104px)] leading-[0.85] font-semibold tracking-[0.02em] text-wine uppercase">
                        {groupTitle}
                      </h2>
                    </div>
                    <div className="md:text-right">
                      <div className="ed-label">
                        {fill(t.collection.itemCount, { count: group.items.length })}
                      </div>
                      <p className="mt-1.5 max-w-[30ch] text-[16px] leading-[1.45] text-muted md:ml-auto">
                        {colBlurb}
                      </p>
                    </div>
                  </div>

                  {/* Alternating Specimen Plates */}
                  {group.items.map((p) => {
                    runningNo += 1;
                    const no = String(runningNo).padStart(2, "0");
                    const isFlipped = runningNo % 2 === 0;
                    const productUrl = `${CATALOG_URL}/${p.slug}`;
                    const productWa = whatsappLink(
                      lang === "ms"
                        ? `Hai Ayasha Blooms! Saya berminat dengan ${p.name} (${formatRM(p.price)}).`
                        : `Hi Ayasha Blooms! I'd like to ask about the ${p.name} (${formatRM(p.price)}).`,
                    );
                    const specs = [
                      ...p.facts.map((f) => ({
                        label: localizeFactLabel(f.label, lang),
                        value: f.value,
                      })),
                      {
                        label: t.collection.leadTimeLabel,
                        value: fill(t.collection.leadTimeValue, vars),
                      },
                    ];

                    return (
                      <article
                        key={p.slug}
                        className="grid items-center gap-7 border-b border-rule py-11 md:grid-cols-[1fr_1.05fr] md:gap-14 md:py-16"
                      >
                        <div className={isFlipped ? "md:order-2" : undefined}>
                          <PosterPlate
                            imageUrl={p.imageUrl}
                            alt={p.name}
                            band={p.band}
                            href={productUrl}
                          />
                        </div>

                        <div className="max-w-[460px]">
                          <div className="ed-label text-muted">
                            No. {no} · {groupTitle}
                          </div>
                          <span className="ed-dash" />

                          <h3 className="mt-2.5 mb-3.5 font-display text-[clamp(36px,5vw,58px)] leading-[0.98] font-semibold text-wine">
                            {p.name}
                          </h3>

                          <div className="font-display text-[30px] font-semibold text-wine sm:text-[32px]">
                            {p.priceFrom ? (
                              <span className="mr-2 font-body text-[17px] font-normal text-muted">
                                {t.collection.from}
                              </span>
                            ) : null}
                            {formatRM(p.price)}
                          </div>

                          {p.summary ? (
                            <p className="mt-3.5 text-[18px] leading-[1.58] text-ink sm:text-[19px]">
                              {p.summary}
                            </p>
                          ) : null}

                          {/* Key-Value Botanical Spec Table */}
                          <dl className="mt-5 grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-1.5 border-t border-rule pt-4">
                            {specs.map((f) => (
                              <div key={f.label} className="contents">
                                <dt className="ed-label !text-[10.5px] !text-muted">{f.label}</dt>
                                <dd className="text-[15.5px] leading-[1.45] text-ink">{f.value}</dd>
                              </div>
                            ))}
                          </dl>

                          <div className="mt-6 flex flex-wrap items-center gap-4">
                            <a href={productUrl} className="btn-editorial">
                              <span>{t.collection.view}</span>
                              <Arrow />
                            </a>
                            <a
                              href={productWa}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 border-b border-rule py-1 font-label text-[11px] font-medium tracking-[0.18em] text-muted uppercase transition-colors hover:border-wine hover:text-wine"
                            >
                              <WhatsAppIcon className="size-4" />
                              <span>{t.collection.askWhatsapp}</span>
                            </a>
                          </div>

                          <p className="mt-2.5 text-[14.5px] text-muted">
                            {t.collection.orderHint}{" "}
                            <a
                              href={productUrl}
                              className="font-medium text-wine underline decoration-rule underline-offset-4 hover:decoration-wine"
                            >
                              app.ayashablooms.com
                            </a>
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </section>
              );
            })
          ) : (
            <section className="py-16">
              <div className="border border-rule px-6 py-12 text-center">
                <p className="text-muted">{t.collection.empty}</p>
                <a href={CATALOG_URL} className="btn-editorial mt-6">
                  <span>{t.collection.all}</span>
                  <Arrow />
                </a>
              </div>
            </section>
          )}
        </div>

        {/* ───────────────────────────────────────────────────────────────
            INTERACTIVE 3D STUDIO — EDITORIAL DEEP WINE FEATURE BAND
           ─────────────────────────────────────────────────────────────── */}
        <section id="studio" className="page pt-16 sm:pt-20">
          <div className="relative overflow-hidden border border-wine-deep bg-wine px-6 py-12 text-paper sm:px-14 sm:py-16">
            {/* Subtle inner editorial hairline frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-rose/35 sm:inset-4"
            />
            {/* Delicate botanical peony watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-8 bottom-4 hidden text-paper/12 md:block"
            >
              <PeonyMark className="w-56" />
            </div>

            <div className="relative max-w-xl">
              <div className="font-label text-[11.5px] font-medium tracking-[0.22em] text-rose uppercase">
                {t.studio.eyebrow}
              </div>
              <span className="mt-2.5 mb-5 block h-px w-7 bg-paper/45" />
              <h2 className="font-display text-[clamp(40px,6.5vw,76px)] leading-[0.92] font-semibold tracking-[0.02em] !text-paper uppercase">
                {t.studio.titleBefore}{" "}
                <em className="font-medium text-rose lowercase italic">{t.studio.titleAccent}</em>{" "}
                {t.studio.titleAfter}
              </h2>
              <p className="mt-5 max-w-[44ch] text-[18px] leading-[1.58] text-paper/90">
                {t.studio.body}
              </p>
              <a href={STUDIO_URL} className="btn-editorial-paper mt-7">
                <CubeIcon />
                <span>{t.studio.cta}</span>
                <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────
            CUSTOM ORDER STATEMENT (Exact Reference Centerpiece)
           ─────────────────────────────────────────────────────────────── */}
        <section id="custom" className="page py-20 text-center sm:py-24">
          <div className="ed-label">{t.custom.eyebrow}</div>
          <span className="ed-dash mx-auto mb-5" />
          <h2 className="font-display text-[clamp(44px,8vw,96px)] leading-[0.9] font-semibold tracking-[0.02em] text-wine uppercase">
            {t.custom.titleBefore}{" "}
            <em className="font-medium text-rose lowercase italic">{t.custom.titleAccent}</em>{" "}
            {t.custom.titleAfter}
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-[18px] leading-[1.58] text-ink sm:text-[19px]">
            {fill(t.custom.body, vars)}
          </p>
          <a
            href={waCustom}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial mt-7"
          >
            <WhatsAppIcon />
            <span>{t.custom.cta}</span>
          </a>

          {/* Hairline-Divided 3-Column Operational Summary Bar */}
          <div className="mt-10 grid grid-cols-1 border-y border-rule sm:grid-cols-3 sm:divide-x sm:divide-rule">
            <div className="px-5 py-5 sm:py-6">
              <div className="ed-label text-muted">{t.custom.area1Label}</div>
              <div className="mt-1 font-display text-[26px] font-semibold text-wine sm:text-[30px]">
                {fill(t.custom.area1Value, vars)}
              </div>
            </div>
            <div className="border-t border-rule px-5 py-5 sm:border-t-0 sm:py-6">
              <div className="ed-label text-muted">{t.custom.area2Label}</div>
              <div className="mt-1 font-display text-[26px] font-semibold text-wine sm:text-[30px]">
                {t.custom.area2Value}
              </div>
            </div>
            <div className="border-t border-rule px-5 py-5 sm:border-t-0 sm:py-6">
              <div className="ed-label text-muted">{t.custom.area3Label}</div>
              <div className="mt-1 font-display text-[26px] font-semibold text-wine sm:text-[30px]">
                {t.custom.area3Value}
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────
            HOW TO ORDER — 4-COLUMN ARCHITECTURAL STEPS
           ─────────────────────────────────────────────────────────────── */}
        <section id="how" className="border-y border-rule bg-paper-2/55 py-16 sm:py-20">
          <div className="page">
            <div className="grid items-end gap-4 border-b border-rule pb-[18px] md:grid-cols-[1fr_auto]">
              <div>
                <div className="ed-label mb-2 text-muted">{t.how.eyebrow}</div>
                <h2 className="font-display text-[clamp(40px,7vw,76px)] leading-[0.88] font-semibold tracking-[0.02em] text-wine uppercase">
                  {t.how.title}
                </h2>
              </div>
              <p className="max-w-[30ch] text-[15.5px] leading-[1.45] text-muted md:text-right">
                {t.how.track}
              </p>
            </div>

            <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-rule">
              {t.how.steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`${
                    i === 0
                      ? "lg:pr-7"
                      : i === 3
                        ? "lg:pl-7"
                        : "lg:px-7"
                  }`}
                >
                  <span className="font-display text-[36px] leading-none font-medium text-rose">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-[26px] leading-[1.08] font-semibold text-wine">
                    {fill(s.title, vars)}
                  </h3>
                  <p className="mt-2.5 text-[16.5px] leading-[1.55] text-ink/90">
                    {fill(s.body, vars)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────
            FOR EVERY OCCASION — TYPOGRAPHIC INDEX BAND
           ─────────────────────────────────────────────────────────────── */}
        <section className="page py-16 text-center sm:py-20">
          <div className="ed-label text-muted">{t.occasions.eyebrow}</div>
          <span className="ed-dash mx-auto mb-5" />
          <h2 className="font-display text-[clamp(34px,5.5vw,56px)] leading-[0.95] font-semibold text-wine uppercase">
            {t.occasions.title}
          </h2>
          <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-x-4 gap-y-2.5 border-y border-rule py-6">
            {t.occasions.items.map((o, i) => (
              <li key={o} className="inline-flex items-center gap-4">
                <span
                  className={`font-display text-[22px] sm:text-[26px] ${
                    i % 2 === 1 ? "text-muted italic" : "font-medium text-ink"
                  }`}
                >
                  {o}
                </span>
                {i < t.occasions.items.length - 1 ? (
                  <span className="text-rose" aria-hidden="true">
                    ·
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        {/* ───────────────────────────────────────────────────────────────
            FAQ — EDITORIAL HAIRLINE ACCORDION
           ─────────────────────────────────────────────────────────────── */}
        <section id="faq" className="page pb-20 sm:pb-24">
          <div className="grid gap-10 border-t border-rule pt-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
            <div>
              <div className="ed-label text-muted">{t.faq.eyebrow}</div>
              <span className="ed-dash" />
              <h2 className="mt-3 font-display text-[clamp(40px,6vw,68px)] leading-[0.9] font-semibold text-wine uppercase">
                {t.faq.title}
              </h2>
              <p className="mt-4 max-w-[30ch] text-[16.5px] leading-[1.55] text-muted">
                {t.contact.body}
              </p>
            </div>

            <div className="divide-y divide-rule border-y border-rule">
              {t.faq.items.map((f, idx) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-baseline gap-4">
                      <span className="font-label text-[11px] font-medium tracking-[0.18em] text-muted">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-[24px] leading-[1.15] font-semibold text-wine sm:text-[27px]">
                        {f.q}
                      </span>
                    </span>
                    <span
                      className="shrink-0 font-label text-[20px] leading-none font-light text-wine transition-transform duration-150 group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pl-9 pr-6 text-[17.5px] leading-[1.6] text-ink/90">
                    {fill(f.a, vars)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ─────────────────────────────────────────────────────────────────
          EDITORIAL 3-COLUMN FOOTER (Exact Reference Structure + Full Utility)
         ───────────────────────────────────────────────────────────────── */}
      <footer id="contact" className="page mt-4 border-t border-ink pt-7 pb-20 sm:pb-12">
        <div className="grid grid-cols-1 items-start gap-8 text-center md:grid-cols-[1fr_auto_1fr] md:gap-6 md:text-left">
          {/* Left Column: Brand Wordmark */}
          <div>
            <a
              href={home}
              className="inline-block font-display text-[30px] leading-none font-semibold tracking-[0.06em] text-wine uppercase"
            >
              Ayasha
              <br />
              Blooms
            </a>
            <p className="mt-2.5 text-[14.5px] text-muted">{t.footer.leftFine}</p>
            <p className="mt-1 text-[14px] text-muted">{t.footer.tagline}</p>
          </div>

          {/* Center Column: Primary Contact & Channels */}
          <div className="text-center">
            <div className="ed-label">{t.footer.midLabel}</div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center justify-center gap-2 font-display text-[32px] leading-[1.1] font-semibold text-wine hover:text-wine-deep sm:text-[36px]"
            >
              <InstagramIcon className="size-6 opacity-80" />
              <span>@{INSTAGRAM_HANDLE}</span>
            </a>
            <div className="mt-4 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
              <a
                href={waGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial"
              >
                <WhatsAppIcon />
                <span>{t.hero.secondary}</span>
              </a>
              <a href={CATALOG_URL} className="btn-editorial-outline">
                <span>{t.nav.order}</span>
                <Arrow />
              </a>
            </div>
            <p className="mt-2.5 text-[14.5px] text-muted">
              {t.contact.whatsapp} {WHATSAPP_DISPLAY}
            </p>
          </div>

          {/* Right Column: Editorial Note & Links */}
          <div className="md:text-right">
            <div className="ed-label">
              <Multiline text={t.footer.rightLabel} />
            </div>
            <p className="mt-2 text-[14.5px] text-muted">{fill(t.footer.rightFine, vars)}</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-label text-[11px] font-medium tracking-[0.18em] text-wine uppercase md:justify-end">
              <a href={CATALOG_URL} className="hover:underline">
                {t.nav.collection}
              </a>
              <a href={STUDIO_URL} className="hover:underline">
                {t.nav.studio}
              </a>
              <a href={`${APP_URL}/login`} className="text-muted hover:text-wine">
                {t.footer.staff}
              </a>
            </div>
          </div>
        </div>

        {/* Colophon Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-rule pt-5 text-[13.5px] text-muted sm:flex-row">
          <span>
            © {new Date().getFullYear()} Ayasha Blooms. {t.footer.rights}
          </span>
          <LangToggle compact />
        </div>
      </footer>

      {/* Sharp Editorial Floating WhatsApp Action on Mobile */}
      <a
        href={waGeneral}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.hero.secondary}
        className="fixed right-3 bottom-3 z-40 grid size-11 place-items-center border border-paper/30 bg-wine/95 text-paper shadow-md shadow-wine-deep/25 transition-colors hover:bg-wine-deep sm:hidden"
      >
        <WhatsAppIcon className="size-5" />
      </a>
    </>
  );
}
