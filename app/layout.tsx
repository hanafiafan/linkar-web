import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import RevealInit from "./reveal";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LINKAR — Ecosystem Enabler · CV Rantai Usaha Nusantara",
  description:
    "LINKAR menghubungkan komunitas, korporat, dan pemerintah dalam satu lingkar dampak — berakar di Yogyakarta, melayani Jawa Tengah & Jawa Timur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${montserrat.variable} h-full`}>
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
