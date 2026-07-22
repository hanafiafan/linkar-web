import type { ReactNode } from "react";
import Image from "next/image";

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Image
        src="/img/linkar-mark.png"
        alt="LINKAR"
        width={32}
        height={32}
        className="h-8 w-8 object-contain"
      />
      <span
        className={`text-xl font-bold tracking-tight ${
          light ? "text-white" : "text-black"
        }`}
      >
        LINKAR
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

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-divider/60 bg-white/85 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Logo />
        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          <li>
            <a href="#tentang" className="hover:text-brand-red">
              Tentang
            </a>
          </li>
          <li>
            <a href="#pengalaman" className="hover:text-brand-red">
              Pengalaman Pengguna
            </a>
          </li>
          <li>
            <a href="#kontak" className="hover:text-brand-red">
              Kontak
            </a>
          </li>
        </ul>
        <CtaButton>Ajak Kolaborasi ↗</CtaButton>
      </nav>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-16 text-center">
        <h1 className="text-display" data-reveal>
          Ecosystem
          <br />
          Enabler
        </h1>

        {/* dashboard mockup (includes orange side accents) */}
        <div
          className="relative mx-auto mt-8 aspect-[1200/527] w-full max-w-5xl"
          data-reveal
          style={{ transitionDelay: "150ms" }}
        >
          <Image
            src="/img/hero.png"
            alt="Dashboard LINKAR — 78% Efficiency Improvements"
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

const PARTNERS = [
  { name: "Rantai Usaha Nusantara", src: "/img/logos/run.png" },
  { name: "NEUverse", src: "/img/logos/neuverse.png" },
  { name: "Gumregah Agriculture", src: "/img/logos/gumregah.png" },
  { name: "HAN", src: "/img/logos/han.png" },
  { name: "Artha.id", src: "/img/logos/artha.png" },
  { name: "Selara Creative", src: "/img/logos/selara.png" },
];

function LogoCloud() {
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
          {PARTNERS.map((p, i) =>
            p.src ? (
              <div
                key={p.name}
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
            ) : (
              <span
                key={p.name}
                className="text-lg font-bold tracking-tight text-brand-gray transition hover:text-brand-red"
                data-reveal
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                {p.name}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About (Tentang Kami)                                                */
/* ------------------------------------------------------------------ */

const LINES = [
  {
    n: "01",
    title: "Advisory & Consulting",
    who: "RUN",
    body: "Konsultasi strategis & operasional untuk klien B2B dan B2G — program design, stakeholder mapping, serta monitoring & evaluasi dampak.",
  },
  {
    n: "02",
    title: "Program & Event Execution",
    who: "Selara · NEUverse · Gumregah",
    body: "Eksekusi lapangan: training, event, kompetisi, inkubasi, dan community activation. Multi-entitas memberi fleksibilitas konteks & segmen.",
  },
  {
    n: "03",
    title: "Community Platform",
    who: "Digital Skill · UMKM · Mitra Tani · NGO",
    body: "Komunitas aktif sebagai bukti jangkauan dan kepercayaan — captive beneficiary yang membuat program lebih mudah dipresentasikan ke klien.",
  },
];

const ANGKA = [
  { v: "6", l: "Entitas dalam Satu Ekosistem" },
  { v: "4", l: "Komunitas Aktif Dibina" },
  { v: "3", l: "Provinsi Wilayah Kerja" },
  { v: "20+", l: "Aktivasi Terlaksana" },
];

const PASAR = [
  {
    v: "1.400 T",
    l: "Ekonomi Kreatif per Tahun",
    s: "±7–8% PDB Nasional · #3 di dunia",
  },
  {
    v: "15–20 T",
    l: "Anggaran CSR Korporat",
    s: "Pertamina, BRI, Mandiri, GoTo, dll",
  },
  {
    v: "64 JT",
    l: "UMKM Menanti Pendampingan",
    s: "Berkontribusi ±60% PDB Indonesia",
  },
];

function About() {
  return (
    <section id="tentang" className="mx-auto max-w-7xl px-6 py-24">
      <p className="eyebrow text-brand-red" data-reveal>
        Tentang Kami
      </p>
      <div
        className="mt-4 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end"
        data-reveal
        style={{ transitionDelay: "100ms" }}
      >
        <h2 className="text-h1">
          Menghubungkan komunitas, korporat, dan pemerintah dalam satu{" "}
          <span className="text-brand-red">EKOSISTEM</span>
        </h2>
        <p className="text-[15px] leading-relaxed text-black/60">
          Di bawah umbrella <strong>CV Rantai Usaha Nusantara (RUN)</strong>,
          LINKAR menyatukan enam entitas yang beroperasi mandiri namun
          terkoordinasi — pendekatan multi-segmen dengan fleksibilitas yang
          jarang dimiliki pemain tunggal. Berakar di{" "}
          <strong>Yogyakarta</strong> dan melayani Jawa Tengah serta Jawa Timur,
          kami mengisi celah yang dilewatkan pemain berbasis Jakarta: membangun
          ekosistem inovasi langsung dari komunitas — dengan dukungan ruang,
          pendanaan, mentorship, dan akses ke korporasi.
        </p>
      </div>

      {/* Tiga Lini */}
      <h3 className="mt-16 text-2xl font-semibold" data-reveal>
        Tiga Lini Yang Saling Menguatkan
      </h3>
      <div className="mt-8 grid gap-10 md:grid-cols-3">
        {LINES.map((l, i) => (
          <div key={l.n} data-reveal style={{ transitionDelay: `${i * 120}ms` }}>
            <div className="text-3xl font-bold text-brand-red">{l.n}</div>
            <div className="mt-3 text-lg font-semibold">{l.title}</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-orange">
              {l.who}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-black/55">
              {l.body}
            </p>
          </div>
        ))}
      </div>

      {/* Linkar dalam Angka */}
      <h3 className="mt-20 text-center text-2xl font-semibold" data-reveal>
        Linkar dalam Angka
      </h3>
      <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/20 md:grid-cols-4 [&>*]:bg-brand-red">
        {ANGKA.map((a, i) => (
          <div
            key={a.l}
            className="px-6 py-10 text-center text-white"
            data-reveal
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <div className="text-5xl font-bold">{a.v}</div>
            <div className="mx-auto mt-3 max-w-[10rem] text-xs opacity-90">
              {a.l}
            </div>
          </div>
        ))}
      </div>

      {/* Kenapa Sekarang */}
      <p
        className="mt-20 text-center text-xs font-semibold uppercase tracking-[0.15em] text-brand-gray"
        data-reveal
      >
        Kenapa Sekarang?
      </p>
      <h3 className="mt-3 text-center text-3xl font-semibold" data-reveal>
        Pasar yang besar, eksekutor yang masih langka
      </h3>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {PASAR.map((p, i) => (
          <div
            key={p.l}
            className="text-center"
            data-reveal
            style={{ transitionDelay: `${i * 120}ms` }}
          >
            <div className="text-4xl font-bold text-brand-orange md:text-5xl">
              {p.v}
            </div>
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

const KOMITMEN = [
  {
    n: "01",
    title: "Meningkatkan kualitas SDM",
    body: "Melalui program dan jaringan kami, kami menambah jumlah anak muda dan dewasa yang memiliki keterampilan relevan — teknis maupun vokasional — untuk pekerjaan layak dan kewirausahaan.",
  },
  {
    n: "02",
    title: "Mendampingi UMKM & wirausaha",
    body: "Kami menjalankan program berorientasi pengembangan yang mendukung aktivitas produktif dan membantu wirausaha — termasuk anak muda dan kelompok rentan — mencapai pekerjaan yang produktif.",
  },
  {
    n: "03",
    title: "Kolaborasi lintas pemangku kepentingan",
    body: "Bersama universitas, industri, dan komunitas, kami mendorong inovasi dan meningkatkan kapabilitas teknologi sektor-sektor produktif di daerah.",
  },
  {
    n: "04",
    title: "Kemitraan publik–swasta",
    body: "Kami mendorong kemitraan publik, publik–swasta, dan masyarakat sipil yang efektif — membangun pengalaman dan strategi kolaborasi sebagaimana di Provinsi Jawa Tengah.",
  },
];

function Commitment() {
  return (
    <section className="bg-brand-cream/50 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-h1" data-reveal>
            Komitmen Kami
          </h2>
          <div className="mt-10 space-y-8">
            {KOMITMEN.map((k, i) => (
              <div
                key={k.n}
                className="flex gap-4"
                data-reveal
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-xl font-bold text-brand-red">{k.n}</div>
                <div>
                  <div className="text-lg font-semibold">{k.title}</div>
                  <p className="mt-1 text-sm leading-relaxed text-black/55">
                    {k.body}
                  </p>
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
            src="/img/photos/commitment.jpg"
            alt="Aktivasi komunitas LINKAR"
            fill
            sizes="(max-width: 1024px) 100vw, 448px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute bottom-4 left-4 rounded-lg bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
            Aktivasi komunitas LINKAR
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Experience (Delight Your Community)                                 */
/* ------------------------------------------------------------------ */

const STORIES = [
  { text: "Peserta program Artha Affiliate Kickstart berkumpul usai sesi, kompak mengangkat tanda salam.", img: "/img/photos/story-artha.jpg" },
  { text: "Buka puasa bersama manajemen ekosistem RUN, dihadiri puluhan anggota tim dari berbagai lini.", img: "/img/photos/story-bukber.jpg" },
  { text: "Tim produksi berpose di panggung usai acara budaya bertema wayang.", img: "/img/photos/story-stage.jpg" },
  { text: "Kunjungan ke Yoso Farm Homestead bersama pengelola dan petani setempat.", img: "/img/photos/story-yosofarm.jpg" },
];

const GALLERY = [
  "/img/photos/gallery-01.jpg",
  "/img/photos/gallery-02.jpg",
  "/img/photos/gallery-03.jpg",
  "/img/photos/gallery-05.jpg",
  "/img/photos/gallery-06.jpg",
  "/img/photos/gallery-07.jpg",
  "/img/photos/gallery-08.jpg",
  "/img/photos/gallery-09.jpg",
  "/img/photos/gallery-10.jpg",
  "/img/photos/gallery-11.jpg",
];

function Experience() {
  return (
    <section id="pengalaman" className="mx-auto max-w-7xl px-6 py-24">
      <p className="eyebrow text-brand-red" data-reveal>
        Pengalaman Pengguna
      </p>
      <div
        className="mt-4 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end"
        data-reveal
        style={{ transitionDelay: "100ms" }}
      >
        <h2 className="text-h1">
          Delight Your
          <br />
          Community
        </h2>
        <div>
          <p className="text-[15px] leading-relaxed text-black/60">
            Menghadirkan pengalaman terbaik adalah tujuan kami. Kami merancang
            setiap aktivasi dengan hati agar komunitas tumbuh, terhubung, dan
            merasa dimiliki di setiap langkah perjalanan.
          </p>
          <CtaButton className="mt-6">Ikuti Kami ↗</CtaButton>
        </div>
      </div>

      <div className="mt-14 grid gap-8 sm:grid-cols-2">
        {STORIES.map((s, i) => (
          <div
            key={i}
            className="group flex gap-5"
            data-reveal
            style={{ transitionDelay: `${(i % 2) * 120}ms` }}
          >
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
              <a
                href="#"
                className="mt-2 text-sm font-medium text-brand-red hover:underline"
              >
                Lihat Detailnya…
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Galeri Aktivasi */}
      <h3
        className="mt-20 text-center text-2xl font-semibold"
        data-reveal
      >
        Jejak Aktivasi LINKAR
      </h3>
      <p
        className="mx-auto mt-3 max-w-xl text-center text-sm text-black/50"
        data-reveal
        style={{ transitionDelay: "80ms" }}
      >
        Cuplikan program, pelatihan, event, dan aktivasi komunitas yang telah kami jalankan.
      </p>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {GALLERY.map((src, i) => (
          <div
            key={src}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-brand-cream/40"
            data-reveal
            style={{ transitionDelay: `${(i % 5) * 60}ms` }}
          >
            <Image
              src={src}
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

function LandscapeCta() {
  return (
    <section id="kontak">
      <div className="relative h-72 w-full md:h-[28rem]">
        <Image
          src="/img/landscape.png"
          alt="Lanskap ekosistem LINKAR"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>
      <div className="mx-auto max-w-2xl px-6 py-20 text-center" data-reveal>
        <h2 className="text-h1">Mari membangun ekosistem dampak bersama</h2>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-black/60">
          Punya program CSR, pelatihan, atau inisiatif komunitas yang ingin
          dieksekusi dengan dampak terukur? Mari bicara.
        </p>
        <CtaButton className="mt-8" href="mailto:halo@linkar.id">
          Hubungi Kami
        </CtaButton>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

const FOOTER_COLS = [
  {
    h: "Layanan",
    links: [
      "Advisory & Consulting",
      "Program & Event Execution",
      "Community Platform",
    ],
  },
  {
    h: "Entitas Ekosistem",
    links: [
      "RUN — Advisory & Consulting",
      "NEUverse — Academy & Training",
      "Selara — Events & Program",
      "Gumregah — Community & UMKM",
      "HAN — Trade & Distribution",
      "Artha — Finance & Capital",
    ],
  },
  {
    h: "Kontak",
    links: ["halo@linkar.id", "Yogyakarta · Jateng · Jatim"],
  },
];

function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div data-reveal>
            <Logo light />
            <p className="mt-1 text-xs text-white/40">
              by CV Rantai Usaha Nusantara
            </p>
            <p className="mt-4 max-w-xs text-sm text-white/50">
              Ecosystem enabler yang menghubungkan komunitas, korporat, dan
              pemerintah dalam satu lingkar dampak.
            </p>
            <p className="mt-4 text-sm font-medium text-brand-orange">
              Everyone can be everyone&rsquo;s gateway.
            </p>
          </div>
          {FOOTER_COLS.map((c, i) => (
            <div key={c.h} data-reveal style={{ transitionDelay: `${(i + 1) * 90}ms` }}>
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
          <span>© 2026 CV Rantai Usaha Nusantara · LINKAR — Ecosystem Enabler</span>
          <span>All Rights Reserved</span>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <About />
        <Commitment />
        <Experience />
        <LandscapeCta />
      </main>
      <Footer />
    </>
  );
}
