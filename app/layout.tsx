import type { Metadata } from "next";
import { Montserrat, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import RevealInit from "./reveal";
import { getSection } from "@/lib/content";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

const FONT_VAR: Record<string, string> = {
  montserrat: "var(--font-montserrat)",
  inter: "var(--font-inter)",
  jakarta: "var(--font-jakarta)",
};

export const metadata: Metadata = {
  title: "LINKAR — Ecosystem Enabler · CV Rantai Usaha Nusantara",
  description:
    "LINKAR menghubungkan komunitas, korporat, dan pemerintah dalam satu lingkar dampak — berakar di Yogyakarta, melayani Jawa Tengah & Jawa Timur.",
};

type ThemeData = {
  colors: {
    brandRed: string;
    brandOrange: string;
    brandCream: string;
    brandOlive: string;
    brandDark: string;
    brandGray: string;
    divider: string;
  };
  fontKey: string;
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const theme = getSection<ThemeData>("theme", false);
  const c = theme.colors;
  const fontVar = FONT_VAR[theme.fontKey] ?? FONT_VAR.montserrat;

  return (
    <html
      lang="id"
      className={`${montserrat.variable} ${inter.variable} ${jakarta.variable} h-full`}
    >
      <head>
        {/* Runtime theming: published brand colors/font override the CSS
            defaults in globals.css without a rebuild. */}
        <style>{`:root{--color-brand-red:${c.brandRed} !important;--color-brand-orange:${c.brandOrange} !important;--color-brand-cream:${c.brandCream} !important;--color-brand-olive:${c.brandOlive} !important;--color-brand-dark:${c.brandDark} !important;--color-brand-gray:${c.brandGray} !important;--color-divider:${c.divider} !important;--font-sans:${fontVar}, ui-sans-serif, system-ui, sans-serif !important}`}</style>
      </head>
      <body className="min-h-full">
        {/* No-JS: reveal everything (scroll animations need JS) */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
        <RevealInit />
      </body>
    </html>
  );
}
