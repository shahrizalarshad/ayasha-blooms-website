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

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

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

function Arrow() {
  return (
    <svg viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.3" className="h-3 w-6" aria-hidden="true">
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

/** Photo with the catalogue's signature rose block behind it. */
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
        className={`absolute -top-5 h-16 w-2/3 bg-rose/80 sm:-top-7 sm:h-24 ${blockSide === "left" ? "left-6" : "right-6"}`}
      />
      <div className="frame relative aspect-[4/5] overflow-hidden bg-blush-deep">
        {src ? (
          <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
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
      <h2 className="display mt-5 text-[2.5rem] leading-[1.02] text-plum sm:text-6xl">{title}</h2>
    </div>
  );
}

export async function HomePage({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const vars = { n: settings.leadDays, p: settings.depositPercent };
  const wa = whatsappLink(t.contact.waMessage);
  const home = lang === "ms" ? "/ms" : "/";
  const withImg = products.filter((p) => p.imageUrl);
  const pick = (slug: string) => withImg.find((p) => p.slug === slug) ?? null;
  const heroProduct = pick("wild-flower-bouquet") ?? withImg[0] ?? null;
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
      <a href="#main" className="label sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-plum focus:px-4 focus:py-3 focus:text-blush">
        {t.nav.skip}
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-blush/90 backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-6 sm:h-20">
          <a href={home} className="flex flex-col leading-none" aria-label="Ayasha Blooms">
            <span className="display text-[1.6rem] tracking-[0.18em] text-plum uppercase sm:text-[1.8rem]">Ayasha</span>
            <span className="label mt-0.5 text-[9px] tracking-[0.5em] text-muted">Blooms</span>
          </a>
          <nav aria-label="Main" className="label hidden items-center gap-7 text-[10.5px] text-ink lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="transition hover:text-plum">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            {langSwitch}
            <a href={CATALOG_URL} className="btn-plum hidden h-10 px-5 text-[10px] sm:inline-flex">
              {t.nav.shop}
            </a>
            <details className="group relative lg:hidden">
              <summary
                aria-label={t.nav.menu}
                className="grid size-10 cursor-pointer list-none place-items-center border border-plum/30 text-plum [&::-webkit-details-marker]:hidden"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="size-5 group-open:hidden" aria-hidden="true">
                  <path d="M4 8h16M4 16h16" />
                </svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="hidden size-5 group-open:block" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </summary>
              <div className="absolute top-12 right-0 w-60 border border-line bg-paper p-3 shadow-xl shadow-plum/10">
                {navLinks.map((l) => (
                  <a key={l.href} href={l.href} className="label block px-3 py-3 text-ink hover:text-plum">
                    {l.label}
                  </a>
                ))}
                <a href={CATALOG_URL} className="btn-plum mt-2 w-full">
                  {t.nav.shop}
                </a>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="wrap grid items-center gap-14 pt-12 pb-20 sm:pt-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-16">
            <div className="relative z-10">
              <p className="label text-muted">{t.hero.kicker}</p>
              <h1 className="display mt-6 text-[4.6rem] leading-[0.86] text-plum sm:text-[7rem] lg:text-[8.6rem]">
                {t.hero.line1}
                <br />
                <em className="font-normal text-rose">{t.hero.line2}</em>
              </h1>
              <p className="mt-8 max-w-md text-[1.15rem] leading-relaxed text-ink/85">{t.hero.lead}</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href={CATALOG_URL} className="btn-plum">
                  {t.hero.primary}
                  <Arrow />
                </a>
                <a href={STUDIO_URL} className="btn-line">
                  {t.hero.secondary}
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[22rem] pr-14 sm:max-w-sm lg:mr-0 lg:max-w-md">
              <FramedPhoto
                src={heroProduct?.imageUrl ?? null}
                alt={heroProduct?.name ?? "Ayasha Blooms"}
                sizes="(min-width:1024px) 26rem, 80vw"
                priority
              />
              {/* Vertical plum tab */}
              <div className="frame absolute top-10 right-0 bottom-10 flex w-12 flex-col items-center justify-between border-0 bg-plum py-6 text-blush sm:w-14">
                <span className="display text-lg tracking-[0.35em] uppercase [writing-mode:vertical-rl]">{t.hero.tab}</span>
                <Bloom className="h-7 w-5 text-blush/80" />
              </div>
              <p className="label absolute -bottom-10 left-0 text-[10px] text-muted">
                — {t.hero.note}
                {heroProduct ? <span className="text-plum"> · {heroProduct.name}</span> : null}
              </p>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <div className="overflow-hidden border-y border-plum/20 bg-plum py-4 text-blush" aria-hidden="true">
          <div className="marquee-track flex w-max">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {[...t.marquee, ...t.marquee].map((m, i) => (
                  <span key={`${k}-${i}`} className="display flex items-center gap-8 px-8 text-2xl italic sm:text-3xl">
                    {m}
                    <Bloom className="h-6 w-4 not-italic text-rose-soft" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Story */}
        <section id="story" className="wrap grid gap-14 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
          <FramedPhoto
            src={storyProduct?.imageUrl ?? null}
            alt={storyProduct?.name ?? "Ayasha Blooms"}
            sizes="(min-width:1024px) 26rem, 80vw"
            blockSide="right"
            className="reveal mx-auto w-full max-w-sm"
          />
          <div className="reveal">
            <p className="label text-muted">{t.story.eyebrow}</p>
            <span aria-hidden="true" className="mt-3 block h-px w-8 bg-plum/40" />
            <blockquote className="display mt-8 text-[2rem] leading-[1.15] text-plum sm:text-[2.7rem]">
              <span aria-hidden="true" className="mr-1 text-rose">“</span>
              {t.story.quote}
              <span aria-hidden="true" className="text-rose">”</span>
            </blockquote>
            <p className="mt-8 max-w-xl text-[1.1rem] leading-relaxed text-ink/80">{t.story.body}</p>
            <p className="label mt-8 text-plum">— {t.story.sign}</p>
          </div>
        </section>

        {/* Craft */}
        <section id="craft" className="border-y border-line bg-paper">
          <div className="wrap py-24 sm:py-32">
            <SectionHead eyebrow={t.craft.eyebrow} title={t.craft.title} />
            <ol className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {t.craft.steps.map((s, i) => (
                <li key={s.title} className="reveal bg-paper p-8">
                  <span className="label text-rose">No. 0{i + 1}</span>
                  <h3 className="display mt-6 text-4xl text-plum">{s.title}</h3>
                  <p className="mt-4 leading-relaxed text-ink/75">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Collections */}
        <section id="collections" className="wrap py-24 sm:py-32">
          <SectionHead eyebrow={t.collections.eyebrow} title={t.collections.title} />
          <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-10">
            {collectionTiles.map((c, i) => (
              <a key={c.name} href={c.href} className={`reveal group block ${i === 1 ? "md:mt-24" : ""}`}>
                <div className="frame relative aspect-[4/5] overflow-hidden bg-blush-deep">
                  {c.cover?.imageUrl ? (
                    <Image
                      src={c.cover.imageUrl}
                      alt={c.cover.name}
                      fill
                      sizes="(min-width:768px) 45vw, 92vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                  ) : null}
                  <span className="label absolute top-0 left-0 bg-plum px-4 py-2.5 text-[10px] text-blush">{c.no}</span>
                </div>
                <div className="mt-7 flex items-end justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <h3 className="display text-5xl text-plum uppercase sm:text-6xl">{c.name}</h3>
                    <p className="mt-2 text-[1.05rem] text-muted">{c.body}</p>
                  </div>
                  <span className="label flex shrink-0 items-center gap-3 text-plum transition group-hover:gap-5">
                    {c.minPrice !== null ? (
                      <span className="hidden text-muted sm:inline">
                        {t.collections.from} {formatRM(c.minPrice)}
                      </span>
                    ) : null}
                    <Arrow />
                  </span>
                </div>
              </a>
            ))}
          </div>

          {withImg.length ? (
            <div className="mt-24">
              <div className="flex items-end justify-between gap-4">
                <p className="label text-muted">{t.collections.signature}</p>
                <a href={CATALOG_URL} className="label flex items-center gap-3 text-plum hover:gap-5 transition-all">
                  {t.collections.viewAll}
                  <Arrow />
                </a>
              </div>
              <ul className="-mx-4 mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 sm:-mx-8 sm:px-8 [scrollbar-width:thin]">
                {withImg.map((p, i) => (
                  <li key={p.slug} className="w-56 shrink-0 snap-start sm:w-64">
                    <a href={`${CATALOG_URL}/${p.slug}`} className="group block">
                      <div className="relative aspect-[4/5] overflow-hidden bg-blush-deep">
                        <Image
                          src={p.imageUrl!}
                          alt={p.name}
                          fill
                          sizes="16rem"
                          className="object-cover transition duration-700 group-hover:scale-[1.05]"
                        />
                      </div>
                      <p className="label mt-4 text-[10px] text-muted">No. {ROMAN[i] ?? i + 1}</p>
                      <p className="display mt-1 text-2xl text-plum">{p.name}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        {/* Studio */}
        <section id="studio" className="relative overflow-hidden bg-plum text-blush">
          <div aria-hidden="true" className="display pointer-events-none absolute -right-6 -bottom-16 text-[16rem] leading-none text-blush/[0.06] select-none sm:text-[22rem]">
            3D
          </div>
          <div className="wrap relative grid gap-10 py-24 sm:py-32 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p className="label text-rose-soft">{t.studio.eyebrow}</p>
              <span aria-hidden="true" className="mt-3 block h-px w-8 bg-rose-soft/50" />
              <h2 className="display mt-6 text-[2.7rem] leading-[1.02] sm:text-7xl">{t.studio.title}</h2>
            </div>
            <div>
              <p className="text-[1.15rem] leading-relaxed text-blush/85">{t.studio.body}</p>
              <a href={STUDIO_URL} className="label mt-8 inline-flex h-12 items-center gap-3 bg-blush px-7 text-plum transition hover:bg-paper">
                {t.studio.cta}
                <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* Occasions */}
        <section className="wrap py-24 text-center sm:py-28">
          <p className="label text-muted">{t.occasions.eyebrow}</p>
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap items-baseline justify-center gap-x-3 gap-y-2">
            {t.occasions.items.map((o, i) => (
              <li key={o} className="display flex items-baseline gap-3 text-[2rem] text-plum sm:text-5xl">
                <span className={i % 2 ? "italic text-rose" : ""}>{o}</span>
                {i < t.occasions.items.length - 1 ? (
                  <span aria-hidden="true" className="text-xl text-rose/60">·</span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        {/* Order & pickup */}
        <section id="visit" className="border-t border-line bg-paper">
          <div className="wrap py-24 sm:py-32">
            <SectionHead eyebrow={t.visit.eyebrow} title={t.visit.title} />
            <dl className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {t.visit.facts.map((f) => (
                <div key={f.label} className="reveal border-t border-plum/30 pt-6">
                  <dt className="label text-muted">{f.label}</dt>
                  <dd className="display mt-3 text-3xl text-plum">{fill(f.value, vars)}</dd>
                  <dd className="mt-3 leading-relaxed text-ink/75">{f.body}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-20 grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
              <p className="display text-4xl text-plum">{t.visit.faqTitle}</p>
              <div className="border-t border-line">
                {t.visit.faq.map((f) => (
                  <details key={f.q} className="group border-b border-line py-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.2rem] text-ink [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span aria-hidden="true" className="display text-3xl leading-none text-plum transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 max-w-2xl leading-relaxed text-ink/75">{fill(f.a, vars)}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="wrap py-24 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="label text-muted">{t.contact.eyebrow}</p>
              <span aria-hidden="true" className="mt-3 block h-px w-8 bg-plum/40" />
              <h2 className="display mt-6 text-[2.8rem] leading-[1] text-plum sm:text-7xl">{t.contact.title}</h2>
              <p className="mt-6 max-w-lg text-[1.1rem] leading-relaxed text-ink/80">{t.contact.body}</p>
            </div>
            <ul className="grid gap-4">
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border border-plum/30 p-5 transition hover:bg-plum hover:text-blush">
                  <span className="flex items-center gap-4">
                    <WhatsAppIcon className="size-6 text-plum group-hover:text-blush" />
                    <span>
                      <span className="label block text-[10px] text-muted group-hover:text-blush/70">{t.contact.whatsapp}</span>
                      <span className="display text-2xl">{WHATSAPP_DISPLAY}</span>
                    </span>
                  </span>
                  <Arrow />
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border border-plum/30 p-5 transition hover:bg-plum hover:text-blush">
                  <span className="flex items-center gap-4">
                    <InstagramIcon className="size-6 text-plum group-hover:text-blush" />
                    <span>
                      <span className="label block text-[10px] text-muted group-hover:text-blush/70">{t.contact.instagram}</span>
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
            <p className="display text-2xl text-plum italic">{t.footer.tagline}</p>
            <div className="label flex flex-wrap gap-x-6 gap-y-2 text-[10px] text-muted">
              <a href={CATALOG_URL} className="hover:text-plum">{t.nav.shop}</a>
              <a href={STUDIO_URL} className="hover:text-plum">{t.nav.studio}</a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-plum">Instagram</a>
              <a href={`${APP_URL}/login`} className="hover:text-plum">{t.footer.staff}</a>
            </div>
          </div>
          <p aria-hidden="true" className="display mt-10 text-center text-[22vw] leading-[0.8] tracking-[0.04em] text-plum/90 uppercase select-none lg:text-[15rem]">
            Ayasha
          </p>
          <p className="label mt-6 text-center text-[10px] text-muted">
            © {new Date().getFullYear()} Ayasha Blooms · Bangi, Selangor · {t.footer.rights}
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp on phones */}
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.contact.whatsapp}
        className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-plum text-blush shadow-lg shadow-plum/30 sm:hidden"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}
