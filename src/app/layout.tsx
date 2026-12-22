import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { hospitalConfig } from "@/data/hospital";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#17345C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(hospitalConfig.siteUrl),
  title: {
    default: hospitalConfig.seo.title,
    template: "%s | Apexx Hospital Sohna",
  },
  description: hospitalConfig.seo.description,
  keywords: hospitalConfig.seo.keywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: hospitalConfig.siteUrl,
    siteName: hospitalConfig.name,
    title: hospitalConfig.seo.title,
    description: hospitalConfig.seo.description,
    images: [
      {
        url: "/images/representative/hero-doctors.jpg",
        width: 1200,
        height: 800,
        alt: "Apexx Hospital Sohna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: hospitalConfig.seo.title,
    description: hospitalConfig.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hospitalJsonLd = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: hospitalConfig.name,
    url: hospitalConfig.siteUrl,
    telephone: "+918295662001",
    address: {
      "@type": "PostalAddress",
      streetAddress: hospitalConfig.address.street,
      addressLocality: `${hospitalConfig.address.locality}, ${hospitalConfig.address.city}`,
      addressRegion: hospitalConfig.address.state,
      postalCode: hospitalConfig.address.postalCode,
      addressCountry: hospitalConfig.address.country,
    },
    hasMap: hospitalConfig.contact.mapsSearchUrl,
  };

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${manrope.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-dark antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalJsonLd) }}
        />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
