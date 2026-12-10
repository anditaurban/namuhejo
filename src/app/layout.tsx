import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://page.namuhejo.id"),
  title:
    "Namu Hejo Glamping Riverside — Glamping Tepi Sungai Pangalengan, Bandung",
  description:
    "Destinasi glamping premium tepi sungai di Pangalengan, Bandung. Nikmati tenda kapasitas 4 orang dengan kamar mandi pribadi, water heater, private api unggun, rafting, ATV, team building, dan paket BBQ.",
  keywords: [
    "Namu Hejo",
    "Glamping Pangalengan",
    "Glamping Bandung",
    "Glamping Tepi Sungai",
    "Rafting Pangalengan",
    "Corporate Outing Pangalengan",
  ],
  openGraph: {
    title: "Namu Hejo Glamping Riverside — Pangalengan, Bandung",
    description:
      "Unleashed New Memorable Adventure With Your Beloved One at Namu Hejo. Glamping tepi sungai, aktivitas outdoor, gathering, dan kuliner di Pangalengan.",
    type: "website",
    locale: "id_ID",
    url: "https://page.namuhejo.id/",
    images: [
      {
        url: "/images/hero/riverside-hero.webp",
        width: 1440,
        height: 1057,
        alt: "Namu Hejo Glamping Riverside di tepi sungai Pangalengan",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Namu Hejo Glamping Riverside",
    description:
      "Destinasi glamping premium di tepi sungai Pangalengan, Bandung untuk keluarga, komunitas, dan perusahaan.",
    url: "https://page.namuhejo.id/",
    telephone: "+6287817342068",
    email: "namuhejo.marketing@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Pulosari, Kec. Pangalengan",
      addressLocality: "Kabupaten Bandung",
      addressRegion: "Jawa Barat",
      postalCode: "40378",
      addressCountry: "ID",
    },
    sameAs: ["https://instagram.com/namuhejo"],
  };

  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Langsung ke konten utama
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
