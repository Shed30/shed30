import type { Metadata, Viewport } from "next";
import { Caveat, Manrope, Source_Sans_3 } from "next/font/google";
// @ts-ignore CSS imports are handled by Next.js
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-source-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const description =
  "Learning design, digital building and practical problem-solving for organisations and individuals. Cheryl Tyler builds learning, apps, websites and AI tools to order, then makes sure you can own them. Based in Aotearoa New Zealand.";

export const metadata: Metadata = {
  metadataBase: new URL("https://shed30.com"),
  title: "Shed30 | Learning design, apps and websites, made to order",
  description,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Shed30 | Thirty years of craft. A shed full of tools.",
    description: "Learning design, apps and websites, built to order and handed over so you can own them.",
    url: "https://shed30.com",
    siteName: "Shed30",
    locale: "en_NZ",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Shed30 logo drawn as a working sketch" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shed30 | Thirty years of craft. A shed full of tools.",
    description: "Learning design, apps and websites, built to order and handed over so you can own them.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#193B55" };

// Tells search engines who runs Shed30 and what it does.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Shed30",
  url: "https://shed30.com",
  logo: "https://shed30.com/icon-512.png",
  image: "https://shed30.com/og-image.jpg",
  email: "cheryl@shed30.com",
  description,
  areaServed: "New Zealand",
  address: { "@type": "PostalAddress", addressCountry: "NZ" },
  founder: {
    "@type": "Person",
    name: "Cheryl Tyler",
    jobTitle: "Learning designer and digital builder",
    sameAs: ["https://www.linkedin.com/in/cheryl-tyler/"],
  },
  sameAs: ["https://www.linkedin.com/in/cheryl-tyler/"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NZ">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {/* Filters that give icons and sketches a hand-drawn wobble */}
        <svg aria-hidden="true" width="0" height="0" className="absolute h-0 w-0 overflow-hidden">
          <defs>
            <filter id="nb-sketch-sm" x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves={2} seed={4} result="n1" />
              <feDisplacementMap in="SourceGraphic" in2="n1" scale={1.8} xChannelSelector="R" yChannelSelector="G" result="d1" />
              <feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves={2} seed={11} result="n2" />
              <feDisplacementMap in="SourceGraphic" in2="n2" scale={2.6} xChannelSelector="G" yChannelSelector="R" result="d2" />
              <feOffset in="d2" dx={0.6} dy={0.5} result="o2" />
              <feComponentTransfer in="o2" result="f2">
                <feFuncA type="linear" slope={0.45} />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="f2" />
                <feMergeNode in="d1" />
              </feMerge>
            </filter>
            <filter id="nb-sketch-lg" x="-5%" y="-10%" width="110%" height="120%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={7} result="n1" />
              <feDisplacementMap in="SourceGraphic" in2="n1" scale={2.6} xChannelSelector="R" yChannelSelector="G" result="d1" />
              <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={19} result="n2" />
              <feDisplacementMap in="SourceGraphic" in2="n2" scale={3.4} xChannelSelector="G" yChannelSelector="R" result="d2" />
              <feOffset in="d2" dx={0.8} dy={0.6} result="o2" />
              <feComponentTransfer in="o2" result="f2">
                <feFuncA type="linear" slope={0.4} />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="f2" />
                <feMergeNode in="d1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
        {children}
      </body>
    </html>
  );
}
