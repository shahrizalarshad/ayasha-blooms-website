import Image from "next/image";
import { MobileMenu } from "@/components/MobileMenu";
import { SignatureRail } from "@/components/SignatureRail";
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

function Bloom({ className = "size-6" }: { className?: string }) {
  // Line-drawn single flower, echoing the catalogue's tab icon.
  return (
    <svg viewBox="0 0 24 32" fill="none" stroke="currentColor" strokeWidth="1.1" className={className} aria-hidden="true">
      <path d="M12 3c2.6 1.6 3.8 4 3.2 6.6-.5 2-1.8 3.2-3.2 3.6-1.4-.4-2.7-1.6-3.2-3.6C8.2 7 9.4 4.6 12 3Z" />
      <path d="M8.8 9.6C6.6 9 5 10 4.8 11.8c2 .9 4.4.9 6.4.3M15.2 9.6c2.2-.6 3.8.4 4 2.2-2 .9-4.4.9-6.4.3" />
      <path d="M12 13.2V30M12 22c-2.4-2.6-5-3-6.6-2.2 1.4 2.2 4 3 6.6 2.2Zm0-2c2-2.2 4.4-2.6 5.8-1.8-1.2 1.9-3.6 2.6-5.8 1.8Z" />
    </svg>
  );
}

function Arrow({ className = "h-3 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      className={`transition-transform duration-200 group-hover:translate-x-1 ${className}`}
      aria-hidden="true"
    >
      <path d="M0 6h22m-5-5 5 5-5 5" />
    </svg>
  );
}

function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

function InstagramIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Photo with the catalogue's signature rose block behind it & fine inner mat frame. */
function FramedPhoto({
  src,
  alt,
  sizes,
  priority,
  className = "",
  blockSide = "left",
}: {
  src: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  blockSide?: "left" | "right";
}) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className={`absolute -top-4 h-14 w-2/3 bg-rose/80 sm:-top-6 sm:h-20 ${blockSide === "left" ? "left-6" : "right-6"}`}
      />
      <div className="frame group relative aspect-[4/5] overflow-hidden bg-blush-deep">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="photo-grade object-cover object-[50%_20%] transition duration-700 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="grid h-full place-items-center text-plum/40">
            <Bloom className="h-16 w-12" />
          </div>
        )}
      </div>
    </div>
  );
}

function SectionHead({ eyebrow, title, align = "left" }: { eyebrow: string; title: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <p className="label text-muted">{eyebrow}</p>
      <span aria-hidden="true" className={`mt-3 block h-px w-8 bg-plum/40 ${align === "center" ? "mx-auto" : ""}`} />
      <h2 className="display mt-5 text-[2.45rem] leading-[1.02] text-plum sm:text-6xl">{title}</h2>
    </div>
  );
}

export async function HomePage({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const minPrice = products.length ? Math.min(...products.map((p) => p.price)) : 100;
  const vars = { n: settings.leadDays, p: settings.depositPercent, price: formatRM(minPrice) };
  const wa = whatsappLink(t.contact.waMessage);
  const home = lang === "ms" ? "/ms" : "/";
  const withImg = products.filter((p) => p.imageUrl);
  const pick = (slug: string) => withImg.find((p) => p.slug === slug) ?? null;
  const heroProduct = pick("thumbelina-bouquet") ?? withImg[0] ?? null;
  const storyProduct = pick("petite-flower-box") ?? withImg[1] ?? null;

  // One tile per category, in catalogue order.
  const categories: { id: string | null; name: string; cover: SiteProduct | null; minPrice: number }[] = [];
  for (const p of products) {
    let c = categories.find((x) => x.id === p.categoryId);
    if (!c) {
      c = { id: p.categoryId, name: p.category ?? "", cover: null, minPrice: p.price };
      categories.push(c);
    }
    if (!c.cover && p.imageUrl) c.cover = p;
    c.minPrice = Math.min(c.minPrice, p.price);
  }
  const collectionTiles = t.collections.items.map((item, i) => {
    const cat = categories[i];
    const cover = i === 0 ? (pick("pink-bouquet") ?? cat?.cover) : (pick("wild-flower-box") ?? cat?.cover);
    return {
      ...item,
      href: cat?.id ? `${CATALOG_URL}?category=${cat.id}` : CATALOG_URL,
      cover: cover ?? null,
      minPrice: cat?.minPrice ?? null,
    };
  });

  const navLinks = [
    { href: "#story", label: t.nav.story },
    { href: "#craft", label: t.nav.craft },
    { href: "#collections", label: t.nav.collections },
    { href: "#studio", label: t.nav.studio },
    { href: "#visit", label: t.nav.visit },
  ];

  const langSwitch = (
    <nav aria-label={t.nav.langLabel} className="label flex items-center gap-2 text-[10px]">
      {(["en", "ms"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 ? <span aria-hidden="true" className="text-muted/50">/</span> : null}
          <a
            href={l === "ms" ? "/ms" : "/"}
            hrefLang={l}
            aria-current={l === lang ? "page" : undefined}
            className={l === lang ? "text-plum underline underline-offset-4" : "text-muted hover:text-plum"}
          >
            {l === "ms" ? "BM" : "EN"}
          </a>
        </span>
      ))}
    </nav>
  );

  return (
    <>
      {/* Subtle letterpress cotton-paper texture across viewport */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none fixed inset-0 z-50 opacity-[0.028] mix-blend-multiply"
      />

      <a
        href="#main"
        className="label sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-plum focus:px-4 focus:py-3 focus:text-blush"
      >
        {t.nav.skip}
      </a>

      {/* Crisp Opaque Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-line/85 bg-blush/[0.97] backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-6 sm:h-[76px]">
          <a href={home} className="group flex items-center gap-2.5 leading-none" aria-label="Ayasha Blooms">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo-mark.svg"
              alt=""
              aria-hidden="true"
              className="size-9 shrink-0 drop-shadow-[0_2px_4px_rgba(123,35,65,0.18)] transition-transform duration-300 group-hover:rotate-12 sm:size-10"
            />
            <span className="flex flex-col items-start leading-none">
              <span className="display text-[1.6rem] leading-none font-semibold tracking-[0.02em] text-plum sm:text-[1.75rem]">
                Ayasha
              </span>
              <span className="mt-1 inline-flex flex-col items-center leading-none">
                <span className="flex gap-[5px]" aria-hidden="true">
                  <span className="block h-[2px] w-[6px] rounded-t-[1px] bg-[#E5B74B]" />
                  <span className="block h-[2px] w-[6px] rounded-t-[1px] bg-[#E5B74B]" />
                  <span className="block h-[2px] w-[6px] rounded-t-[1px] bg-[#E5B74B]" />
                  <span className="block h-[2px] w-[6px] rounded-t-[1px] bg-[#E5B74B]" />
                </span>
                <span className="rounded-[2px] bg-gradient-to-b from-[#F0C866] to-[#DDA93A] px-2 py-[2px] font-sans text-[8px] font-bold tracking-[0.28em] text-[#611237] uppercase">
                  Blooms
                </span>
              </span>
            </span>
          </a>
          <nav aria-label="Main" className="label hidden items-center gap-7 text-[10.5px] text-ink lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="border-b border-transparent py-1 transition-colors hover:border-plum hover:text-plum"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            {langSwitch}
            <a href={CATALOG_URL} className="btn-plum hidden h-10 px-5 text-[10px] sm:inline-flex">
              {t.nav.shop}
            </a>
            <MobileMenu
              lang={lang}
              links={navLinks}
              menuLabel={t.nav.menu}
              closeLabel={t.nav.close}
              shopLabel={t.nav.shop}
              shopHref={CATALOG_URL}
              waHref={wa}
              waLabel={t.contact.whatsapp}
              waDisplay={WHATSAPP_DISPLAY}
              instagramHref={INSTAGRAM_URL}
              instagramHandle={INSTAGRAM_HANDLE}
              locationLabel={t.contact.location}
            />
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero — Framed so burgundy marquee anchors the bottom edge of 1440×900 above the fold */}
        <section className="relative overflow-hidden">
          <div className="wrap grid items-center gap-10 pt-7 pb-14 sm:pt-12 sm:pb-16 lg:min-h-[calc(100svh-8.5rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-10">
            <div className="relative z-10">
              <p className="label text-muted">{t.hero.kicker}</p>
              <h1 className="display mt-4 text-[3.85rem] leading-[0.87] text-plum sm:mt-6 sm:text-[6.5rem] lg:text-[8rem]">
                {t.hero.line1}
                <br />
                <em className="font-normal text-rose-ink">{t.hero.line2}</em>
              </h1>
              <p className="mt-5 max-w-md text-[1.08rem] leading-relaxed text-ink/85 sm:mt-7 sm:text-[1.15rem]">
                {t.hero.lead}
              </p>

              <div className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:gap-3">
                <a href={CATALOG_URL} className="btn-plum group">
                  <span>{t.hero.primary}</span>
                  <Arrow />
                </a>
                <a href={STUDIO_URL} className="btn-line">
                  {t.hero.secondary}
                </a>
              </div>

              {/* Subtle atelier micro-ledger balancing left column visual weight */}
              <dl className="label mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-[10px] text-muted sm:mt-9">
                <div className="flex items-center gap-2">
                  <span className="size-1 bg-plum/60" aria-hidden="true" />
                  <dd className="text-ink">{fill(t.hero.metaFrom, vars)}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <span className="size-1 bg-plum/60" aria-hidden="true" />
                  <dd>{fill(t.hero.metaLead, vars)}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <span className="size-1 bg-plum/60" aria-hidden="true" />
                  <dd>{t.hero.metaPickup}</dd>
                </div>
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-[20.5rem] pr-12 pb-6 sm:max-w-[23rem] sm:pr-14 sm:pb-4 lg:mr-0 lg:max-w-[25rem]">
              <FramedPhoto
                src={heroProduct?.imageUrl ?? null}
                alt={heroProduct?.name ?? "Ayasha Blooms"}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 340px, 82vw"
                priority
              />
              {/* Vertical plum spine */}
              <div className="absolute top-8 right-0 bottom-14 flex w-11 flex-col items-center justify-between bg-plum py-5 text-blush shadow-[0_14px_30px_-10px_rgba(94,25,49,0.4)] sm:top-10 sm:bottom-12 sm:w-14 sm:py-6">
                <span className="display text-base tracking-[0.35em] uppercase [writing-mode:vertical-rl] sm:text-lg">
                  {t.hero.tab}
                </span>
                <Bloom className="h-6 w-4 text-blush/80 sm:h-7 sm:w-5" />
              </div>
              <p className="label absolute bottom-0 left-0 text-[10px] text-muted">
                — {t.hero.note}
                {heroProduct ? <span className="text-plum"> · {heroProduct.name}</span> : null}
              </p>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <div className="overflow-hidden border-y border-plum/20 bg-plum py-3.5 text-blush" aria-hidden="true">
          <div className="marquee-track flex w-max">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {[...t.marquee, ...t.marquee].map((m, i) => (
                  <span key={`${k}-${i}`} className="display flex items-center gap-8 px-8 text-[1.45rem] italic sm:text-[1.7rem]">
                    {m}
                    <Bloom className="h-5 w-4 not-italic text-rose-soft" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Story */}
        <section id="story" className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-20">
          <FramedPhoto
            src={storyProduct?.imageUrl ?? null}
            alt={storyProduct?.name ?? "Ayasha Blooms"}
            sizes="(min-width: 1024px) 384px, 84vw"
            blockSide="right"
            className="reveal mx-auto w-full max-w-sm"
          />
          <div className="reveal">
            <p className="label text-muted">{t.story.eyebrow}</p>
            <span aria-hidden="true" className="mt-3 block h-px w-8 bg-plum/40" />
            <blockquote className="display mt-7 text-[1.95rem] leading-[1.15] text-plum sm:text-[2.65rem]">
              <span aria-hidden="true" className="mr-1 text-rose">“</span>
              {t.story.quote}
              <span aria-hidden="true" className="text-rose">”</span>
            </blockquote>
            <p className="mt-7 max-w-xl text-[1.1rem] leading-relaxed text-ink/82">{t.story.body}</p>
            <div className="mt-7 flex items-center gap-4">
              <Image
                src="/brand/mascot-seal.png"
                alt="Ayasha Blooms mascot seal"
                width={56}
                height={56}
                className="size-14 shrink-0 rounded-full drop-shadow-[0_6px_14px_rgba(94,25,49,0.2)]"
              />
              <div>
                <p className="label text-plum">— {t.story.sign}</p>
                <p className="display mt-0.5 text-base text-muted italic">{t.footer.tagline}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Craft */}
        <section id="craft" className="border-y border-line bg-paper">
          <div className="wrap py-20 sm:py-24">
            <SectionHead eyebrow={t.craft.eyebrow} title={t.craft.title} />
            <ol className="mt-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {t.craft.steps.map((s, i) => (
                <li key={s.title} className="reveal bg-paper p-7 sm:p-8">
                  <span className="label text-rose-ink">No. 0{i + 1}</span>
                  <h3 className="display mt-5 text-[2.2rem] text-plum sm:text-4xl">{s.title}</h3>
                  <p className="mt-3.5 leading-relaxed text-ink/78">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Collections */}
        <section id="collections" className="wrap py-20 sm:py-24">
          <SectionHead eyebrow={t.collections.eyebrow} title={t.collections.title} />
          <div className="mt-14 grid gap-14 md:grid-cols-2 md:items-start md:gap-10">
            {collectionTiles.map((c, i) => (
              <a
                key={c.name}
                href={c.href}
                className={`reveal group flex flex-col ${i === 1 ? "md:mt-16" : ""}`}
              >
                <div className="frame relative aspect-[4/5] overflow-hidden bg-blush-deep">
                  {c.cover?.imageUrl ? (
                    <Image
                      src={c.cover.imageUrl}
                      alt={c.cover.name}
                      fill
                      sizes="(min-width: 1024px) 520px, (min-width: 768px) 45vw, 92vw"
                      className="photo-grade object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : null}
                  <span className="label absolute top-0 left-0 bg-plum px-4 py-2.5 text-[10px] text-blush">
                    {c.no}
                  </span>
                </div>
                <div className="mt-7 flex flex-1 flex-col border-b border-line pb-5">
                  <h3 className="display text-[2.5rem] leading-[0.95] text-plum uppercase sm:text-[3.25rem]">
                    {c.name}
                  </h3>
                  <div className="mt-auto flex items-end justify-between gap-4 pt-3">
                    <p className="text-[1.05rem] text-muted">{c.body}</p>
                    <span className="label flex shrink-0 items-center gap-3 text-plum">
                      {c.minPrice !== null ? (
                        <span className="text-muted">
                          {t.collections.from} {formatRM(c.minPrice)}
                        </span>
                      ) : null}
                      <Arrow />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {withImg.length ? (
            <SignatureRail
              items={withImg}
              eyebrow={t.collections.signature}
              viewAllLabel={t.collections.viewAll}
              fromLabel={t.collections.from}
              viewItemLabel={t.collections.viewItem}
              prevLabel={t.collections.prev}
              nextLabel={t.collections.next}
            />
          ) : null}
        </section>

        {/* Interactive 3D Studio — Double-Framed Haute Atelier Band */}
        <section id="studio" className="relative overflow-hidden bg-plum text-blush">
          {/* Architectural inner double hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-rose-soft/20 sm:inset-5"
          />
          <div
            aria-hidden="true"
            className="display pointer-events-none absolute -right-4 -bottom-14 text-[15rem] leading-none text-blush/[0.045] select-none sm:text-[21rem]"
          >
            3D
          </div>

          <div className="wrap relative grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
            <div>
              <p className="label text-rose-soft">{t.studio.eyebrow}</p>
              <span aria-hidden="true" className="mt-3 block h-px w-8 bg-rose-soft/50" />
              <h2 className="display mt-6 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.25rem]">
                {t.studio.title}
              </h2>
              <p className="mt-6 max-w-lg text-[1.12rem] leading-relaxed text-blush/85">{t.studio.body}</p>
              <a
                href={STUDIO_URL}
                className="label group mt-8 inline-flex h-12 items-center gap-3 bg-blush px-7 text-plum transition-colors hover:bg-paper"
              >
                <span>{t.studio.cta}</span>
                <Arrow />
              </a>
            </div>

            {/* Bespoke 3-step studio atelier specimen panel */}
            <div className="border border-rose-soft/25 bg-plum-dark/45 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-rose-soft/20 pb-4">
                <span className="label flex items-center gap-2.5 text-[10px] text-rose-soft">
                  <span className="size-1.5 bg-rose-soft" aria-hidden="true" />
                  {t.studio.badge}
                </span>
                <Bloom className="h-5 w-4 text-rose-soft/75" />
              </div>

              <ol className="divide-y divide-rose-soft/15">
                {t.studio.steps.map((step) => (
                  <li key={step.no} className="flex items-baseline gap-5 py-4 first:pt-5 last:pb-1">
                    <span className="label text-[10px] text-rose-soft">{step.no}</span>
                    <div>
                      <p className="display text-2xl leading-tight text-blush">{step.label}</p>
                      <p className="mt-1 text-[0.98rem] text-blush/70">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Occasions — Interactive High-Contrast Typographic Index */}
        <section className="wrap py-20 text-center sm:py-24">
          <p className="label text-muted">{t.occasions.eyebrow}</p>
          <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap items-baseline justify-center gap-x-3 gap-y-2 border-y border-line py-8">
            {t.occasions.items.map((o, i) => (
              <li key={o} className="display flex items-baseline gap-3 text-[1.9rem] text-plum sm:text-[2.85rem]">
                <a
                  href={whatsappLink(fill(t.occasions.waPrompt, { occasion: o }))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`border-b border-transparent transition-colors hover:border-plum ${
                    i % 2 ? "italic text-rose-ink hover:text-plum" : "hover:text-plum-dark"
                  }`}
                >
                  {o}
                </a>
                {i < t.occasions.items.length - 1 ? (
                  <span aria-hidden="true" className="text-xl text-rose-ink/55">·</span>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.98rem] text-muted italic">{t.occasions.hint}</p>
        </section>

        {/* Order & pickup */}
        <section id="visit" className="border-t border-line bg-paper">
          <div className="wrap py-20 sm:py-24">
            <SectionHead eyebrow={t.visit.eyebrow} title={t.visit.title} />
            <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {t.visit.facts.map((f) => (
                <div key={f.label} className="reveal border-t border-plum/30 pt-6">
                  <dt className="label text-muted">{f.label}</dt>
                  <dd className="display mt-3 text-3xl text-plum">{fill(f.value, vars)}</dd>
                  <dd className="mt-3 leading-relaxed text-ink/78">{f.body}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-18 grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
              <p className="display text-4xl text-plum">{t.visit.faqTitle}</p>
              <div className="border-t border-line">
                {t.visit.faq.map((f) => (
                  <details key={f.q} className="group border-b border-line py-5 sm:py-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.18rem] text-ink transition-colors hover:text-plum [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span aria-hidden="true" className="display text-3xl leading-none text-plum transition-transform duration-200 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 max-w-2xl leading-relaxed text-ink/78">{fill(f.a, vars)}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="wrap py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="label text-muted">{t.contact.eyebrow}</p>
              <span aria-hidden="true" className="mt-3 block h-px w-8 bg-plum/40" />
              <h2 className="display mt-6 text-[2.65rem] leading-[1] text-plum sm:text-7xl">{t.contact.title}</h2>
              <p className="mt-6 max-w-lg text-[1.1rem] leading-relaxed text-ink/82">{t.contact.body}</p>
            </div>
            <ul className="grid gap-4">
              <li>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-plum/30 bg-paper/40 p-5 transition-colors hover:border-plum hover:bg-plum hover:text-blush"
                >
                  <span className="flex items-center gap-4">
                    <WhatsAppIcon className="size-6 text-plum transition-colors group-hover:text-blush" />
                    <span>
                      <span className="label block text-[10px] text-muted transition-colors group-hover:text-blush/75">
                        {t.contact.whatsapp}
                      </span>
                      <span className="display text-2xl">{WHATSAPP_DISPLAY}</span>
                    </span>
                  </span>
                  <Arrow />
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-plum/30 bg-paper/40 p-5 transition-colors hover:border-plum hover:bg-plum hover:text-blush"
                >
                  <span className="flex items-center gap-4">
                    <InstagramIcon className="size-6 text-plum transition-colors group-hover:text-blush" />
                    <span>
                      <span className="label block text-[10px] text-muted transition-colors group-hover:text-blush/75">
                        {t.contact.instagram}
                      </span>
                      <span className="display text-2xl">@{INSTAGRAM_HANDLE}</span>
                    </span>
                  </span>
                  <Arrow />
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="overflow-hidden border-t border-line bg-blush-deep/60">
        <div className="wrap pt-14 pb-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-mark.svg" alt="" aria-hidden="true" className="size-8 shrink-0" />
              <p className="display text-2xl text-plum italic">{t.footer.tagline}</p>
            </div>
            <div className="label flex flex-wrap gap-x-6 gap-y-2 text-[10px] text-muted">
              <a href={CATALOG_URL} className="hover:text-plum">{t.nav.shop}</a>
              <a href={STUDIO_URL} className="hover:text-plum">{t.nav.studio}</a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-plum">{t.contact.whatsapp}</a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-plum">Instagram</a>
              <a href={`${APP_URL}/login`} className="hover:text-plum">{t.footer.staff}</a>
            </div>
          </div>
          <p
            aria-hidden="true"
            className="display mt-10 text-center text-[22vw] leading-[0.8] tracking-[0.04em] text-plum/90 uppercase select-none lg:text-[15rem]"
          >
            Ayasha
          </p>
          <p className="label mt-6 text-center text-[10px] text-muted">
            © {new Date().getFullYear()} Ayasha Blooms · Bangi, Selangor · {t.footer.rights}
          </p>
        </div>
        {/* Signature Variasi 4 botanical brick-green trim */}
        <div aria-hidden="true" className="h-1.5 w-full bg-[#3E7B58]" />
      </footer>
    </>
  );
}
