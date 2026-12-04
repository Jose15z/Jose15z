import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Geist_Pixel } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { LanguageProvider } from "@/lib/i18n";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Cursor } from "@/components/layout/Cursor";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-instrument-serif", subsets: ["latin", "latin-ext"], weight: "400", style: ["normal", "italic"] });
const pixel = Geist_Pixel({ variable: "--font-geist-pixel", subsets: ["latin"], preload: false, adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  keywords: [
    "Jose Manuel Rodriguez Ospina",
    "Software Engineer",
    "Backend Engineer",
    "Full-Stack Developer",
    "AI Engineering",
    "Java",
    "Spring Boot",
    "Python",
    "FastAPI",
    "React",
    "TypeScript",
    "Colombia",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
    alternateLocale: ["es_CO"],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090d",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  image: `${site.url}${site.photo}`,
  address: { "@type": "PostalAddress", addressLocality: "Armenia", addressRegion: "Quindío", addressCountry: "CO" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad del Quindío" },
  sameAs: [site.github, site.linkedin],
  knowsAbout: ["Backend development", "Full-stack development", "AI-powered applications", "Java", "Spring Boot", "Python", "FastAPI", "React", "TypeScript", "PostgreSQL"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${serif.variable} ${pixel.variable}`}>
      <body className="grain min-h-dvh">
        <script
          type="application/ld+json"
          // Static, author-controlled JSON — safe to inline.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <LanguageProvider>
          <a
            href="#main"
            className="fixed left-4 top-3 z-[120] -translate-y-24 rounded-full bg-ink px-4 py-2 text-sm font-medium text-[#0b0b10] transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <SmoothScroll />
          <Cursor />
          <Navigation />
          <main id="main">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
