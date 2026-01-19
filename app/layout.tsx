import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://chaincheckapi.com'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: "ChainCheckAPI - Crypto Address Validation API",
    template: "%s | ChainCheckAPI",
  },
  description: "Validate cryptocurrency addresses across 100+ blockchain networks instantly. Secure, lightweight, and developer-friendly REST API.",
  keywords: ["crypto address validator", "blockchain api", "bitcoin validation", "ethereum address check", "crypto api"],
  authors: [{ name: "ChainCheckAPI Team" }],
  creator: "ChainCheckAPI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://chaincheckapi.com",
    title: "ChainCheckAPI - The Lightweight Crypto Validation Layer",
    description: "Validate cryptocurrency addresses across 100+ blockchain networks instantly. Eliminate errors and lost funds.",
    siteName: "ChainCheckAPI",
    images: [
      {
        url: "/og-image.png", // We'll need to generate this or use a placeholder
        width: 1200,
        height: 630,
        alt: "ChainCheckAPI Preview",
      },
    ],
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
  twitter: {
    card: "summary_large_image",
    title: "ChainCheckAPI - Crypto Address Validation API",
    description: "Validate cryptocurrency addresses across 100+ blockchain networks instantly.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${firaCode.variable} antialiased bg-vscode-bg text-vscode-text font-sans`}
      >
        <Navbar />
        <main className="pt-12">
          {children}
        </main>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "ChainCheckAPI",
              "applicationCategory": "DeveloperApplication",
              "operatingSystem": "Any",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              },
              "description": "Validate cryptocurrency addresses across 100+ blockchain networks instantly via REST API."
            })
          }}
        />
      </body>
    </html>
  );
}
