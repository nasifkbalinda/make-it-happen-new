import type { Metadata } from "next";
import { Geist_Mono, Inter_Tight } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google"; // <-- NEW: Imported Google Analytics
import "./globals.css";

// 1. Updated import to bring in the Server Wrapper instead of the Client Header
import HeaderWrapper from "../components/HeaderWrapper";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import Tracking from "../components/Tracking";

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Make It Happen",
  legalName: "Rahmah Tech Systems Ltd",
  url: "https://makeithappen.ug",
  logo: "https://makeithappen.ug/icon.png",
  image: "https://makeithappen.ug/og-image.png",
  description:
    "Make It Happen solves real business problems. We listen first, then build the software, websites, AI automation and marketing that save you money or make you more.",
  email: "hello@makeithappen.ug",
  telephone: "+256790879117",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Xtreme Mall, Kiwatule, Naalya Road, Level 2",
    addressLocality: "Kampala",
    addressCountry: "UG",
  },
  areaServed: ["Uganda", "Kenya", "Rwanda", "East Africa", "Africa"],
  sameAs: [
    "https://www.linkedin.com/company/make-it-happen-ug/",
    "https://www.facebook.com/profile.php?id=61593567038870",
    "https://x.com/Makeithappenug",
  ],
};

// Site-wide defaults. Any page that declares its own `openGraph` replaces this
// block wholesale, so pages without one (services, projects, about, contact,
// privacy, terms) inherit a correct preview instead of having no og:image at
// all — which leaves crawlers to fall back to the favicon.
export const metadata: Metadata = {
  metadataBase: new URL("https://makeithappen.ug"),
  title: "Make It Happen | Software, Web Design & AI Automation Uganda",
  description:
    "Make It Happen solves real business problems. We listen first, then build the software, websites, AI automation and marketing that save you money or make you more.",
  openGraph: {
    title: "Make It Happen | Software, Web Design & AI Automation Uganda",
    description:
      "We listen first, then build the software, websites, AI automation and marketing that save you money or make you more.",
    url: "https://makeithappen.ug",
    siteName: "Make It Happen",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Make It Happen Tech Agency Kampala",
      },
    ],
    locale: "en_UG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Make It Happen | Software, Web Design & AI Automation Uganda",
    description:
      "We listen first, then build the software, websites, AI automation and marketing that save you money or make you more.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${interTight.variable} ${geistMono.variable} ${interTight.className} bg-paper text-ink antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {/* 2. Render the new Server Wrapper here! */}
        <HeaderWrapper />

        <main className="relative z-10 min-h-screen">
          {children}
        </main>

        <Footer />
        <FloatingWhatsApp whatsappNumber="+256790879117" />

        {/* NEW: GOOGLE ANALYTICS SCRIPT */}
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "G-LX9GVERQF8"} />

        {/* META PIXEL (production only, skipped on /admin) + contact-link tracking */}
        <Tracking />
      </body>
    </html>
  );
}