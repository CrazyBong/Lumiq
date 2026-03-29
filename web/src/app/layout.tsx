import type { Metadata } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ClientLenis } from "@/components/ui/ClientLenis";

const clashDisplay = localFont({
  src: "../../public/fonts/ClashDisplay-Variable.woff2",
  variable: "--font-display",
  display: "swap",
});

const cabinetGrotesk = localFont({
  src: "../../public/fonts/CabinetGrotesk-Variable.woff2",
  variable: "--font-heading",
  display: "swap",
});

const satoshi = localFont({
  src: "../../public/fonts/Satoshi-Variable.woff2",
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lumiq — AI Built by Builders, for Real Problems",
    template: "%s | Lumiq",
  },
  description:
    "Lumiq is an AI lab shipping products that solve real problems. Two founders, one mission. Currently building Varunastra. Join the waitlist.",
  keywords: ["Lumiq", "AI lab", "Varunastra", "AI tools", "machine learning startup", "Indian AI startup", "AI waitlist"],
  authors: [{ name: "Lumiq" }],
  metadataBase: new URL("https://lumiq.ai"),
  alternates: { canonical: "https://lumiq.ai" },
  openGraph: {
    title: "Lumiq - AI Built by Builders, for Real Problems",
    description: "Two founders. One mission. Real products, real problems. No fluff.",
    url: "https://lumiq.ai",
    siteName: "Lumiq",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Lumiq — AI Lab" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumiq - AI Built by Builders",
    description: "Two founders. Real products, real problems. No fluff.",
    images: ["/og-image.png"],
    creator: "@lumiqai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://lumiq.ai/#org",
      name: "Lumiq",
      url: "https://lumiq.ai",
      description: "AI lab building intelligent products for real-world problems.",
      foundingDate: "2026",
      founder: [
        { "@type": "Person", name: "Founder 1" },
        { "@type": "Person", name: "Founder 2" },
      ],
      sameAs: [
        "https://twitter.com/lumiqai",
        "https://github.com/lumiqai",
        "https://www.linkedin.com/company/lumiqai",
      ],
    },
    {
      "@type": "SoftwareApplication",
      name: "Varunastra",
      applicationCategory: "AIApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", availability: "https://schema.org/PreOrder" },
      description: "AI-powered intelligence infrastructure. Named after India's autonomous heavyweight torpedo.",
    },
    {
      "@type": "WebSite",
      "@id": "https://lumiq.ai/#website",
      url: "https://lumiq.ai",
      name: "Lumiq",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://lumiq.ai/search?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${clashDisplay.variable} ${cabinetGrotesk.variable} ${satoshi.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ClientLenis />
        {children}
      </body>
    </html>
  );
}
