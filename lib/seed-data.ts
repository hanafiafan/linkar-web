// Verbatim copy of the content that used to be hardcoded in app/page.tsx,
// inserted into SQLite the first time the DB file doesn't exist yet so day
// one of the CMS looks identical to the static page it replaces.

export const SECTION_SEED = {
  navbar: {
    logoText: "LINKAR",
    navLinks: [
      { label: "Tentang", href: "#tentang" },
      { label: "Pengalaman Pengguna", href: "#pengalaman" },
      { label: "Kontak", href: "#kontak" },
    ],
    ctaLabel: "Ajak Kolaborasi ↗",
    ctaHref: "#kontak",
  },
  hero: {
    headlineLine1: "Ecosystem",
    headlineLine2: "Enabler",
    imageSrc: "/img/hero.png",
    imageAlt: "Dashboard LINKAR — 78% Efficiency Improvements",
  },
  about: {
    eyebrow: "Tentang Kami",
    headingPrefix:
      "Menghubungkan komunitas, korporat, dan pemerintah dalam satu",
    headingHighlight: "EKOSISTEM",
    bodyText:
      "Di bawah umbrella CV Rantai Usaha Nusantara (RUN), LINKAR menyatukan enam entitas yang beroperasi mandiri namun terkoordinasi — pendekatan multi-segmen dengan fleksibilitas yang jarang dimiliki pemain tunggal. Berakar di Yogyakarta dan melayani Jawa Tengah serta Jawa Timur, kami mengisi celah yang dilewatkan pemain berbasis Jakarta: membangun ekosistem inovasi langsung dari komunitas — dengan dukungan ruang, pendanaan, mentorship, dan akses ke korporasi.",
    linesHeading: "Tiga Lini Yang Saling Menguatkan",
    angkaHeading: "Linkar dalam Angka",
    kenapaEyebrow: "Kenapa Sekarang?",
    kenapaHeading: "Pasar yang besar, eksekutor yang masih langka",
  },
  commitment: {
    heading: "Komitmen Kami",
    imageSrc: "/img/photos/commitment.jpg",
    imageCaption: "Aktivasi komunitas LINKAR",
  },
  experience: {
    eyebrow: "Pengalaman Pengguna",
    headingLine1: "Delight Your",
    headingLine2: "Community",
    bodyText:
      "Menghadirkan pengalaman terbaik adalah tujuan kami. Kami merancang setiap aktivasi dengan hati agar komunitas tumbuh, terhubung, dan merasa dimiliki di setiap langkah perjalanan.",
    ctaLabel: "Ikuti Kami ↗",
    galleryHeading: "Jejak Aktivasi LINKAR",
    gallerySubcopy:
      "Cuplikan program, pelatihan, event, dan aktivasi komunitas yang telah kami jalankan.",
  },
  landscape_cta: {
    imageSrc: "/img/landscape.png",
    heading: "Mari membangun ekosistem dampak bersama",
    bodyText:
      "Punya program CSR, pelatihan, atau inisiatif komunitas yang ingin dieksekusi dengan dampak terukur? Mari bicara.",
    ctaLabel: "Hubungi Kami",
    ctaHref: "mailto:halo@linkar.id",
  },
  footer: {
    taglineText: "by CV Rantai Usaha Nusantara",
    descriptionText:
      "Ecosystem enabler yang menghubungkan komunitas, korporat, dan pemerintah dalam satu lingkar dampak.",
    sloganText: "Everyone can be everyone’s gateway.",
    copyrightText:
      "© 2026 CV Rantai Usaha Nusantara · LINKAR — Ecosystem Enabler",
    rightsText: "All Rights Reserved",
  },
  theme: {
    colors: {
      brandRed: "#ff3e34",
      brandOrange: "#ff9d00",
      brandCream: "#ece2c6",
      brandOlive: "#485c11",
      brandDark: "#1e1e1e",
      brandGray: "#929292",
      divider: "#e9e9e9",
    },
    fontKey: "montserrat",
  },
};

export const COLLECTION_SEED = {
  partners: [
    { name: "Rantai Usaha Nusantara", src: "/img/logos/run.png" },
    { name: "NEUverse", src: "/img/logos/neuverse.png" },
    { name: "Gumregah Agriculture", src: "/img/logos/gumregah.png" },
    { name: "HAN", src: "/img/logos/han.png" },
    { name: "Artha.id", src: "/img/logos/artha.png" },
    { name: "Selara Creative", src: "/img/logos/selara.png" },
  ],
  lines: [
    {
      title: "Advisory & Consulting",
      who: "RUN",
      body: "Konsultasi strategis & operasional untuk klien B2B dan B2G — program design, stakeholder mapping, serta monitoring & evaluasi dampak.",
    },
    {
      title: "Program & Event Execution",
      who: "Selara · NEUverse · Gumregah",
      body: "Eksekusi lapangan: training, event, kompetisi, inkubasi, dan community activation. Multi-entitas memberi fleksibilitas konteks & segmen.",
    },
    {
      title: "Community Platform",
      who: "Digital Skill · UMKM · Mitra Tani · NGO",
      body: "Komunitas aktif sebagai bukti jangkauan dan kepercayaan — captive beneficiary yang membuat program lebih mudah dipresentasikan ke klien.",
    },
  ],
  stats_angka: [
    { v: "6", l: "Entitas dalam Satu Ekosistem" },
    { v: "4", l: "Komunitas Aktif Dibina" },
    { v: "3", l: "Provinsi Wilayah Kerja" },
    { v: "20+", l: "Aktivasi Terlaksana" },
  ],
  stats_pasar: [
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
  ],
  komitmen: [
    {
      title: "Meningkatkan kualitas SDM",
      body: "Melalui program dan jaringan kami, kami menambah jumlah anak muda dan dewasa yang memiliki keterampilan relevan — teknis maupun vokasional — untuk pekerjaan layak dan kewirausahaan.",
    },
    {
      title: "Mendampingi UMKM & wirausaha",
      body: "Kami menjalankan program berorientasi pengembangan yang mendukung aktivitas produktif dan membantu wirausaha — termasuk anak muda dan kelompok rentan — mencapai pekerjaan yang produktif.",
    },
    {
      title: "Kolaborasi lintas pemangku kepentingan",
      body: "Bersama universitas, industri, dan komunitas, kami mendorong inovasi dan meningkatkan kapabilitas teknologi sektor-sektor produktif di daerah.",
    },
    {
      title: "Kemitraan publik–swasta",
      body: "Kami mendorong kemitraan publik, publik–swasta, dan masyarakat sipil yang efektif — membangun pengalaman dan strategi kolaborasi sebagaimana di Provinsi Jawa Tengah.",
    },
  ],
  stories: [
    {
      text: "Peserta program Artha Affiliate Kickstart berkumpul usai sesi, kompak mengangkat tanda salam.",
      img: "/img/photos/story-artha.jpg",
    },
    {
      text: "Buka puasa bersama manajemen ekosistem RUN, dihadiri puluhan anggota tim dari berbagai lini.",
      img: "/img/photos/story-bukber.jpg",
    },
    {
      text: "Tim produksi berpose di panggung usai acara budaya bertema wayang.",
      img: "/img/photos/story-stage.jpg",
    },
    {
      text: "Kunjungan ke Yoso Farm Homestead bersama pengelola dan petani setempat.",
      img: "/img/photos/story-yosofarm.jpg",
    },
  ],
  gallery: [
    { src: "/img/photos/gallery-01.jpg" },
    { src: "/img/photos/gallery-02.jpg" },
    { src: "/img/photos/gallery-03.jpg" },
    { src: "/img/photos/gallery-05.jpg" },
    { src: "/img/photos/gallery-06.jpg" },
    { src: "/img/photos/gallery-07.jpg" },
    { src: "/img/photos/gallery-08.jpg" },
    { src: "/img/photos/gallery-09.jpg" },
    { src: "/img/photos/gallery-10.jpg" },
    { src: "/img/photos/gallery-11.jpg" },
  ],
  footer_columns: [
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
  ],
};
