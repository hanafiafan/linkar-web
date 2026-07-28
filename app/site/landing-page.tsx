import type { ReactNode } from "react";
import Image from "next/image";
import { getCollection, getSection } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Content types (shapes written by the CMS, read here)                */
/* ------------------------------------------------------------------ */

type NavbarData = {
  logoText: string;
  navLinks: { label: string; href: string }[];
  ctaLabel: string;
  ctaHref: string;
};
type HeroData = { headlineLine1: string; headlineLine2: string; imageSrc: string; imageAlt: string };
type PartnerItem = { id: number; name: string; src: string };
type AboutData = {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  bodyText: string;
  linesHeading: string;
  angkaHeading: string;
  kenapaEyebrow: string;
  kenapaHeading: string;
};
type LineItem = { id: number; title: string; who: string; body: string };
type StatItem = { id: number; v: string; l: string };
type MarketStatItem = { id: number; v: string; l: string; s: string };
type CommitmentData = { heading: string; imageSrc: string; imageCaption: string };
type KomitmenItem = { id: number; title: string; body: string };
type ExperienceData = {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  bodyText: string;
  ctaLabel: string;
  galleryHeading: string;
  gallerySubcopy: string;
};
type StoryItem = { id: number; text: string; img: string };
type GalleryItem = { id: number; src: string };
type LandscapeCtaData = { imageSrc: string; heading: string; bodyText: string; ctaLabel: string; ctaHref: string };
type FooterData = {
  taglineText: string;
  descriptionText: string;
  sloganText: string;
  copyrightText: string;
  rightsText: string;
};
type FooterColumnItem = { id: number; h: string; links: string[] };

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function Logo({ light = false, text }: { light?: boolean; text: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Image
        src="/img/linkar-mark.png"
        alt={text}
        width={32}
        height={32}
        className="h-8 w-8 object-contain"
      />
      <span
        className={`text-xl font-bold tracking-tight ${light ? "text-white" : "text-black"}`}
      >
        {text}
      </span>
    </span>
  );
}

function CtaButton({
  children,
  className = "",
  href = "#kontak",
}: {
  children: ReactNode;
  className?: string;
  href?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-1.5 rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-red/30 hover:brightness-95 active:translate-y-0 ${className}`}
    >
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Navbar                                                              */
/* ------------------------------------------------------------------ */

function Navbar({ data }: { data: NavbarData }) {
  return (
    <header className="sticky top-0 z-50 border-b border-divider/60 bg-white/85 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Logo text={data.logoText} />
        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          {data.navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-brand-red">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <CtaButton href={data.ctaHref}>{data.ctaLabel}</CtaButton>
      </nav>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero({ data }: { data: HeroData }) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-16 text-center">
        <h1 className="text-display" data-reveal>
          {data.headlineLine1}
          <br />
          {data.headlineLine2}
        </h1>

        <div
          className="relative mx-auto mt-8 aspect-[1200/527] w-full max-w-5xl"
          data-reveal
          style={{ transitionDelay: "150ms" }}
        >
          <Image
            src={data.imageSrc}
            alt={data.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Logo cloud                                                          */
/* ------------------------------------------------------------------ */

function LogoCloud({ partners }: { partners: PartnerItem[] }) {
  return (
    <section className="border-y border-divider bg-white py-14">
      <div className="mx-auto max-w-7xl px-6">
        <p
          className="text-center text-xs font-semibold uppercase tracking-[0.15em] text-brand-gray"
          data-reveal
        >
          Satu Lingkar, Enam Kekuatan
        </p>
        <div className="mt-10 grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((p, i) => (
            <div
              key={p.id}
              className="relative h-12 w-full max-w-[140px]"
              data-reveal
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <Image
                src={p.src}
                alt={p.name}
                fill
                sizes="140px"
                className="object-contain opacity-60 grayscale transition duration-300 hover:scale-105 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About (Tentang Kami)                                                */
/* ------------------------------------------------------------------ */

function About({
  data,
  lines,
  angka,
  pasar,
}: {
  data: AboutData;
  lines: LineItem[];
  angka: StatItem[];
  pasar: MarketStatItem[];
}) {
  return (
    <section id="tentang" className="mx-auto max-w-7xl px-6 py-24">
      <p className="eyebrow text-brand-red" data-reveal>
        {data.eyebrow}
      </p>
      <div
        className="mt-4 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end"
        data-reveal
        style={{ transitionDelay: "100ms" }}
      >
        <h2 className="text-h1">
          {data.headingPrefix} <span className="text-brand-red">{data.headingHighlight}</span>
        </h2>
        <p className="text-[15px] leading-relaxed text-black/60">{data.bodyText}</p>
      </div>

      <h3 className="mt-16 text-2xl font-semibold" data-reveal>
        {data.linesHeading}
      </h3>
      <div className="mt-8 grid gap-10 md:grid-cols-3">
        {lines.map((l, i) => (
          <div key={l.id} data-reveal style={{ transitionDelay: `${i * 120}ms` }}>
            <div className="text-3xl font-bold text-brand-red">{String(i + 1).padStart(2, "0")}</div>
            <div className="mt-3 text-lg font-semibold">{l.title}</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-orange">
              {l.who}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-black/55">{l.body}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-20 text-center text-2xl font-semibold" data-reveal>
        {data.angkaHeading}
      </h3>
      <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/20 md:grid-cols-4 [&>*]:bg-brand-red">
        {angka.map((a, i) => (
          <div
            key={a.id}
            className="px-6 py-10 text-center text-white"
            data-reveal
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <div className="text-5xl font-bold">{a.v}</div>
            <div className="mx-auto mt-3 max-w-[10rem] text-xs opacity-90">{a.l}</div>
          </div>
        ))}
      </div>

      <p
        className="mt-20 text-center text-xs font-semibold uppercase tracking-[0.15em] text-brand-gray"
        data-reveal
      >
        {data.kenapaEyebrow}
      </p>
      <h3 className="mt-3 text-center text-3xl font-semibold" data-reveal>
        {data.kenapaHeading}
      </h3>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {pasar.map((p, i) => (
          <div key={p.id} className="text-center" data-reveal style={{ transitionDelay: `${i * 120}ms` }}>
            <div className="text-4xl font-bold text-brand-orange md:text-5xl">{p.v}</div>
            <div className="mt-2 text-sm font-semibold">{p.l}</div>
            <div className="mt-1 text-xs text-black/45">{p.s}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Commitment (Komitmen Kami)                                          */
/* ------------------------------------------------------------------ */

function Commitment({ data, komitmen }: { data: CommitmentData; komitmen: KomitmenItem[] }) {
  return (
    <section className="bg-brand-cream/50 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-h1" data-reveal>
            {data.heading}
          </h2>
          <div className="mt-10 space-y-8">
            {komitmen.map((k, i) => (
              <div key={k.id} className="flex gap-4" data-reveal style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="text-xl font-bold text-brand-red">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <div className="text-lg font-semibold">{k.title}</div>
                  <p className="mt-1 text-sm leading-relaxed text-black/55">{k.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          className="group relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl bg-brand-cream/40"
          data-reveal
          style={{ transitionDelay: "150ms" }}
        >
          <Image
            src={data.imageSrc}
            alt={data.imageCaption}
            fill
            sizes="(max-width: 1024px) 100vw, 448px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute bottom-4 left-4 rounded-lg bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
            {data.imageCaption}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Experience (Delight Your Community)                                 */
/* ------------------------------------------------------------------ */

function Experience({
  data,
  stories,
  gallery,
}: {
  data: ExperienceData;
  stories: StoryItem[];
  gallery: GalleryItem[];
}) {
  return (
    <section id="pengalaman" className="mx-auto max-w-7xl px-6 py-24">
      <p className="eyebrow text-brand-red" data-reveal>
        {data.eyebrow}
      </p>
      <div
        className="mt-4 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end"
        data-reveal
        style={{ transitionDelay: "100ms" }}
      >
        <h2 className="text-h1">
          {data.headingLine1}
          <br />
          {data.headingLine2}
        </h2>
        <div>
          <p className="text-[15px] leading-relaxed text-black/60">{data.bodyText}</p>
          <CtaButton className="mt-6">{data.ctaLabel}</CtaButton>
        </div>
      </div>

      <div className="mt-14 grid gap-8 sm:grid-cols-2">
        {stories.map((s, i) => (
          <div key={s.id} className="group flex gap-5" data-reveal style={{ transitionDelay: `${(i % 2) * 120}ms` }}>
            <div className="relative h-24 w-24 flex-none overflow-hidden rounded-2xl bg-brand-cream/40">
              <Image
                src={s.img}
                alt={`Aktivasi LINKAR ${i + 1}`}
                fill
                sizes="96px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-sm leading-relaxed">{s.text}</p>
              <a href="#" className="mt-2 text-sm font-medium text-brand-red hover:underline">
                Lihat Detailnya…
              </a>
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-20 text-center text-2xl font-semibold" data-reveal>
        {data.galleryHeading}
      </h3>
      <p className="mx-auto mt-3 max-w-xl text-center text-sm text-black/50" data-reveal style={{ transitionDelay: "80ms" }}>
        {data.gallerySubcopy}
      </p>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {gallery.map((g, i) => (
          <div
            key={g.id}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-brand-cream/40"
            data-reveal
            style={{ transitionDelay: `${(i % 5) * 60}ms` }}
          >
            <Image
              src={g.src}
              alt={`Aktivasi LINKAR ${i + 1}`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Landscape + centered CTA                                            */
/* ------------------------------------------------------------------ */

function LandscapeCta({ data }: { data: LandscapeCtaData }) {
  return (
    <section id="kontak">
      <div className="relative h-72 w-full md:h-[28rem]">
        <Image src={data.imageSrc} alt="Lanskap ekosistem LINKAR" fill sizes="100vw" className="object-cover" priority />
      </div>
      <div className="mx-auto max-w-2xl px-6 py-20 text-center" data-reveal>
        <h2 className="text-h1">{data.heading}</h2>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-black/60">{data.bodyText}</p>
        <CtaButton className="mt-8" href={data.ctaHref}>
          {data.ctaLabel}
        </CtaButton>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer({ data, columns }: { data: FooterData; columns: FooterColumnItem[] }) {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div data-reveal>
            <Logo light text="LINKAR" />
            <p className="mt-1 text-xs text-white/40">{data.taglineText}</p>
            <p className="mt-4 max-w-xs text-sm text-white/50">{data.descriptionText}</p>
            <p className="mt-4 text-sm font-medium text-brand-orange">{data.sloganText}</p>
          </div>
          {columns.map((c, i) => (
            <div key={c.id} data-reveal style={{ transitionDelay: `${(i + 1) * 90}ms` }}>
              <h4 className="text-sm font-semibold">{c.h}</h4>
              <ul className="mt-4 space-y-2 text-sm text-white/50">
                {c.links.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <span>{data.copyrightText}</span>
          <span>{data.rightsText}</span>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default async function LandingPage({ preview = false }: { preview?: boolean }) {
  const navbar = getSection<NavbarData>("navbar", preview);
  const hero = getSection<HeroData>("hero", preview);
  const partners = getCollection<Omit<PartnerItem, "id">>("partners", preview);
  const about = getSection<AboutData>("about", preview);
  const lines = getCollection<Omit<LineItem, "id">>("lines", preview);
  const angka = getCollection<Omit<StatItem, "id">>("stats_angka", preview);
  const pasar = getCollection<Omit<MarketStatItem, "id">>("stats_pasar", preview);
  const commitment = getSection<CommitmentData>("commitment", preview);
  const komitmen = getCollection<Omit<KomitmenItem, "id">>("komitmen", preview);
  const experience = getSection<ExperienceData>("experience", preview);
  const stories = getCollection<Omit<StoryItem, "id">>("stories", preview);
  const gallery = getCollection<Omit<GalleryItem, "id">>("gallery", preview);
  const landscapeCta = getSection<LandscapeCtaData>("landscape_cta", preview);
  const footer = getSection<FooterData>("footer", preview);
  const footerColumns = getCollection<Omit<FooterColumnItem, "id">>("footer_columns", preview);

  return (
    <>
      <Navbar data={navbar} />
      <main>
        <Hero data={hero} />
        <LogoCloud partners={partners as PartnerItem[]} />
        <About data={about} lines={lines as LineItem[]} angka={angka as StatItem[]} pasar={pasar as MarketStatItem[]} />
        <Commitment data={commitment} komitmen={komitmen as KomitmenItem[]} />
        <Experience data={experience} stories={stories as StoryItem[]} gallery={gallery as GalleryItem[]} />
        <LandscapeCta data={landscapeCta} />
      </main>
      <Footer data={footer} columns={footerColumns as FooterColumnItem[]} />
    </>
  );
}
