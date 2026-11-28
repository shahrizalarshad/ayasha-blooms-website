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

function Mark({ className = "size-8" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/logo-mark.svg" alt="" aria-hidden="true" className={className} />
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden="true">
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ProductCard({ p, viewLabel, fromLabel }: { p: SiteProduct; viewLabel: string; fromLabel: string }) {
  return (
    <a
      href={`${CATALOG_URL}/${p.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/10"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        {p.imageUrl ? (
          <Image
            src={p.imageUrl}
            alt={p.name}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full place-items-center">
            <Mark className="size-16 opacity-40" />
          </div>
        )}
        {p.category ? (
          <span className="absolute top-3 left-3 rounded-full bg-surface/90 px-3 py-1 text-[11px] font-medium tracking-wide text-muted uppercase backdrop-blur">
            {p.category}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-2xl leading-tight font-semibold">{p.name}</h3>
          <p className="shrink-0 text-[15px] font-medium text-brand">
            {p.priceFrom ? <span className="mr-1 text-xs font-normal text-faint">{fromLabel}</span> : null}
            {formatRM(p.price)}
          </p>
        </div>
        {p.summary ? <p className="line-clamp-3 text-sm leading-relaxed text-muted">{p.summary}</p> : null}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-brand">
          {viewLabel}
          <Arrow />
        </span>
      </div>
    </a>
  );
}

export async function HomePage({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const vars = { n: settings.leadDays, p: settings.depositPercent };
  const minPrice = products.length ? Math.min(...products.map((p) => p.price)) : 100;
  const heroImages = products.filter((p) => p.imageUrl).slice(0, 3);
  const wa = whatsappLink(t.contact.waMessage);
  const home = lang === "ms" ? "/ms" : "/";

  const navLinks = [
    { href: "#collection", label: t.nav.collection },
    { href: "#how", label: t.nav.how },
    { href: "#studio", label: t.nav.studio },
    { href: "#faq", label: t.nav.faq },
    { href: "#contact", label: t.nav.contact },
  ];

  const LangSwitch = ({ className = "" }: { className?: string }) => (
    <nav aria-label={t.nav.langLabel} className={`flex items-center rounded-full border border-line bg-surface p-0.5 text-xs font-medium ${className}`}>
      {(["en", "ms"] as const).map((l) => (
        <a
          key={l}
          href={l === "ms" ? "/ms" : "/"}
          hrefLang={l}
          aria-current={l === lang ? "page" : undefined}
          className={`rounded-full px-2.5 py-1 ${l === lang ? "bg-brand text-white" : "text-muted hover:text-ink"}`}
        >
          {l === "ms" ? "BM" : "EN"}
        </a>
      ))}
    </nav>
  );

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white">
        {t.nav.skip}
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-canvas/85 backdrop-blur-md">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <a href={home} className="flex items-center gap-2.5" aria-label="Ayasha Blooms">
            <Mark />
            <span className="font-serif text-[1.45rem] leading-none font-semibold tracking-tight text-brand">Ayasha Blooms</span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-muted lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="transition hover:text-brand">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2.5">
            <LangSwitch />
            <a href={CATALOG_URL} className="btn hidden h-10 px-5 text-sm sm:inline-flex">
              {t.nav.order}
            </a>
            <details className="group relative lg:hidden">
              <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-line bg-surface [&::-webkit-details-marker]:hidden" aria-label="Menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5 group-open:hidden" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                </svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="hidden size-5 group-open:block" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
                </svg>
              </summary>
              <div className="absolute top-12 right-0 w-56 rounded-2xl border border-line bg-surface p-2 shadow-xl shadow-ink/5">
                {navLinks.map((l) => (
                  <a key={l.href} href={l.href} className="block rounded-xl px-3 py-2.5 text-[15px] hover:bg-brand-soft">
                    {l.label}
                  </a>
                ))}
                <a href={CATALOG_URL} className="btn mt-2 h-11 w-full text-sm">
                  {t.nav.order}
                </a>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-32 size-[34rem] rounded-full bg-brand-soft blur-3xl" />
          <div className="container-x relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
            <div>
              <p className="eyebrow">{t.hero.eyebrow}</p>
              <h1 className="mt-4 font-serif text-[3.4rem] leading-[0.95] font-semibold tracking-tight text-ink sm:text-7xl lg:text-[5.5rem]">
                {t.hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">{t.hero.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={CATALOG_URL} className="btn">
                  {t.hero.primary}
                  <Arrow />
                </a>
                <a href={wa} className="btn-ghost" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  {t.hero.secondary}
                </a>
              </div>
              <dl className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-line border-y border-line py-4 text-center">
                <div className="px-2">
                  <dt className="text-[11px] tracking-[0.12em] text-faint uppercase">{t.hero.fact1}</dt>
                  <dd className="mt-1 font-serif text-xl font-semibold text-brand sm:text-2xl">{formatRM(minPrice)}</dd>
                </div>
                <div className="px-2">
                  <dt className="text-[11px] tracking-[0.12em] text-faint uppercase">{t.hero.fact2}</dt>
                  <dd className="mt-1 font-serif text-xl font-semibold text-brand sm:text-2xl">{fill(t.hero.fact2Value, vars)}</dd>
                </div>
                <div className="px-2">
                  <dt className="text-[11px] tracking-[0.12em] text-faint uppercase">{t.hero.fact3}</dt>
                  <dd className="mt-1.5 text-sm font-medium text-ink">{t.hero.fact3Value}</dd>
                </div>
              </dl>
            </div>

            {/* Arched photo trio */}
            <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-3 sm:gap-4 lg:max-w-none">
              {heroImages.length >= 3 ? (
                <>
                  <div className="relative row-span-2 aspect-[3/5] overflow-hidden rounded-t-full rounded-b-3xl border-4 border-surface bg-cream shadow-xl shadow-brand/10">
                    <Image src={heroImages[0].imageUrl!} alt={heroImages[0].name} fill priority sizes="(min-width:1024px) 22vw, 45vw" className="object-cover" />
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-3xl border-4 border-surface bg-cream shadow-lg shadow-brand/10">
                    <Image src={heroImages[1].imageUrl!} alt={heroImages[1].name} fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover" />
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-3xl rounded-br-[4rem] border-4 border-surface bg-cream shadow-lg shadow-brand/10">
                    <Image src={heroImages[2].imageUrl!} alt={heroImages[2].name} fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover" />
                  </div>
                </>
              ) : (
                <div className="col-span-2 grid aspect-[4/5] place-items-center rounded-t-full rounded-b-3xl bg-brand-soft">
                  <Mark className="size-28" />
                </div>
              )}
              <div className="absolute -bottom-4 -left-2 flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-sage shadow-md sm:-left-6">
                <span className="size-2 rounded-full bg-sage" aria-hidden="true" />
                {t.why.items[0].title}
              </div>
            </div>
          </div>
        </section>

        {/* Why */}
        <section className="border-y border-line bg-surface">
          <div className="container-x py-14 sm:py-20">
            <p className="eyebrow">{t.why.eyebrow}</p>
            <h2 className="h2 mt-3 max-w-2xl">{t.why.title}</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {t.why.items.map((item, i) => (
                <div key={item.title} className="rounded-3xl bg-canvas p-6">
                  <span className="font-serif text-4xl font-semibold text-brand/30">0{i + 1}</span>
                  <h3 className="mt-3 text-lg font-medium">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Collection */}
        <section id="collection" className="container-x py-16 sm:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">{t.collection.eyebrow}</p>
              <h2 className="h2 mt-3">{t.collection.title}</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{t.collection.lead}</p>
            </div>
            <a href={CATALOG_URL} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand hover:underline">
              {t.collection.all}
              <Arrow />
            </a>
          </div>
          {products.length ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <ProductCard key={p.slug} p={p} viewLabel={t.collection.view} fromLabel={t.collection.from} />
              ))}
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-64 flex-col justify-end rounded-3xl border border-dashed border-brand/30 bg-brand-soft/50 p-6 transition hover:bg-brand-soft"
              >
                <Mark className="mb-auto size-12" />
                <h3 className="mt-6 font-serif text-2xl font-semibold">{t.collection.customTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t.collection.customBody}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                  <WhatsAppIcon className="size-4" />
                  {t.hero.secondary}
                </span>
              </a>
            </div>
          ) : (
            <p className="mt-10 rounded-3xl border border-dashed border-line p-8 text-center text-muted">{t.collection.empty}</p>
          )}
        </section>

        {/* 3D Studio */}
        <section id="studio" className="container-x pb-16 sm:pb-24">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand px-6 py-12 text-white sm:px-12 sm:py-16">
            <div aria-hidden="true" className="absolute -right-16 -bottom-24 size-80 rounded-full bg-white/10" />
            <div aria-hidden="true" className="absolute top-8 right-10 hidden opacity-25 sm:block">
              <Mark className="size-40 brightness-0 invert" />
            </div>
            <div className="relative max-w-xl">
              <p className="text-xs font-medium tracking-[0.16em] text-white/75 uppercase">{t.studio.eyebrow}</p>
              <h2 className="mt-3 font-serif text-[2.1rem] leading-[1.08] font-semibold sm:text-5xl">{t.studio.title}</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-white/85">{t.studio.body}</p>
              <a href={STUDIO_URL} className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-brand transition hover:bg-brand-soft">
                {t.studio.cta}
                <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* How to order */}
        <section id="how" className="border-y border-line bg-cream/60">
          <div className="container-x py-16 sm:py-24">
            <p className="eyebrow">{t.how.eyebrow}</p>
            <h2 className="h2 mt-3">{t.how.title}</h2>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.how.steps.map((s, i) => (
                <li key={s.title} className="rounded-3xl border border-line bg-surface p-6">
                  <span className="grid size-10 place-items-center rounded-full bg-brand-soft font-serif text-xl font-semibold text-brand">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-medium">{fill(s.title, vars)}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{fill(s.body, vars)}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted">{t.how.track}</p>
          </div>
        </section>

        {/* Occasions */}
        <section className="container-x py-14 sm:py-20 text-center">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">{t.occasions.title}</h2>
          <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2.5">
            {t.occasions.items.map((o) => (
              <li key={o} className="rounded-full border border-brand/20 bg-surface px-4 py-2 text-sm text-ink">
                {o}
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-line bg-surface">
          <div className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">{t.faq.eyebrow}</p>
              <h2 className="h2 mt-3">{t.faq.title}</h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {t.faq.items.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-10 text-[15px] leading-relaxed text-muted">{fill(f.a, vars)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="container-x py-16 sm:py-24">
          <div className="grid gap-8 rounded-[2rem] border border-line bg-surface p-6 sm:p-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">{t.contact.eyebrow}</p>
              <h2 className="h2 mt-3">{t.contact.title}</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{t.contact.body}</p>
            </div>
            <ul className="grid gap-3">
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-line p-4 transition hover:border-brand/40 hover:bg-brand-soft/40">
                  <span className="grid size-11 place-items-center rounded-full bg-sage-soft text-sage"><WhatsAppIcon /></span>
                  <span>
                    <span className="block text-xs tracking-wide text-faint uppercase">{t.contact.whatsapp}</span>
                    <span className="font-medium">{WHATSAPP_DISPLAY}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-line p-4 transition hover:border-brand/40 hover:bg-brand-soft/40">
                  <span className="grid size-11 place-items-center rounded-full bg-brand-soft text-brand"><InstagramIcon /></span>
                  <span>
                    <span className="block text-xs tracking-wide text-faint uppercase">{t.contact.instagram}</span>
                    <span className="font-medium">@{INSTAGRAM_HANDLE}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4 rounded-2xl border border-line p-4">
                <span className="grid size-11 place-items-center rounded-full bg-cream text-brand">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5" aria-hidden="true">
                    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                </span>
                <span>
                  <span className="block text-xs tracking-wide text-faint uppercase">{t.contact.location}</span>
                  <span className="font-medium">{t.contact.locationValue}</span>
                </span>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-cream/60">
        <div className="container-x flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Mark className="size-9" />
            <div>
              <p className="font-serif text-xl font-semibold text-brand">Ayasha Blooms</p>
              <p className="text-sm text-muted">{t.footer.tagline}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <a href={CATALOG_URL} className="hover:text-brand">{t.nav.collection}</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand">Instagram</a>
            <a href={`${APP_URL}/login`} className="hover:text-brand">{t.footer.staff}</a>
            <span className="text-faint">© {new Date().getFullYear()} Ayasha Blooms. {t.footer.rights}</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp on mobile */}
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.hero.secondary}
        className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-sage text-white shadow-lg shadow-sage/30 sm:hidden"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}
