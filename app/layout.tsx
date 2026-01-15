import type { Metadata } from "next";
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
  title: "ChainCheckAPI - Crypto Validation Layer",
  description: "Validate crypto addresses across 100+ chains.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${firaCode.variable} antialiased bg-vscode-bg text-vscode-text font-sans`}
      >
        <Navbar />
        <main className="pt-12 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
