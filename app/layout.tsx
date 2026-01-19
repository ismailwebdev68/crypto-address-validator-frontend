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
    default: "ChainCheckAPI - The Lightweight Crypto Validation Layer for Developers",
    template: "%s | ChainCheckAPI",
  },
  description: "Validate wallet addresses instantly across 100+ networks including Bitcoin, Ethereum, and Solana. The fastest, most affordable crypto validation API.",
  keywords: ["crypto address validator", "web3 api", "bitcoin validation", "ethereum address check", "blockchain development tools", "api for developers"],
  authors: [{ name: "ChainCheckAPI Team" }],
  creator: "ChainCheckAPI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://chaincheckapi.com",
    title: "ChainCheckAPI - The Lightweight Crypto Validation Layer for Developers",
    description: "Validate wallet addresses instantly across 100+ networks including Bitcoin, Ethereum, and Solana. The fastest, most affordable crypto validation API.",
    siteName: "ChainCheckAPI",
    images: [
      {
        url: "/opengraph-image", // Points to the generated opengraph-image.tsx endpoint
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
    title: "ChainCheckAPI - The Lightweight Crypto Validation Layer for Developers",
    description: "Validate wallet addresses instantly across 100+ networks including Bitcoin, Ethereum, and Solana.",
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
      </body>
    </html>
  );
}
