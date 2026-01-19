import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowRight, Play } from 'lucide-react';
import { CodePreview } from '@/components/CodePreview';
import { SupportedChains } from '@/components/SupportedChains';
import { Footer } from '@/components/Footer';

// Lazy load feature card icons (below the fold)
const LazyFeatureCards = dynamic(() => import('@/components/FeatureCards'), {
  loading: () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full animate-pulse">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-[var(--card-bg)] border border-[var(--card-border)] p-6 rounded-lg h-40" />
      ))}
    </div>
  ),
  ssr: true,
});

export default function Home() {
  return (
    <>
      <div className="flex flex-col min-h-[calc(100vh-3rem)] p-8 max-w-7xl mx-auto">
        {/* Hero Section - Two Column Layout */}
        <section className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-16 mt-8 animate-in fade-in zoom-in duration-500">
          {/* Left Column - Copy & CTAs */}
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="flex items-center gap-2 justify-center lg:justify-start text-vscode-accent mb-4">
                <span className="text-xl font-bold tracking-wide">ChainCheck</span>
                <span className="text-xl font-light text-white">API</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                Validate Crypto Addresses{' '}
                <span className="text-vscode-accent">Instantly.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 font-mono max-w-xl">
                The lightweight validation layer for 100+ chains. Verify addresses with sub-millisecond latency.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/demo"
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:scale-105 transition-all active:scale-95"
              >
                <Play size={18} />
                Try Live Demo
              </Link>
              <Link
                href="/docs"
                className="flex items-center justify-center gap-2 px-8 py-3.5 border border-gray-500 text-gray-300 font-semibold rounded-lg hover:bg-white/5 hover:border-gray-400 transition-all active:scale-95"
              >
                Read the Docs
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* Right Column - Code Preview */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <CodePreview />
          </div>
        </section>

        {/* Supported Chains Strip - Official Logos */}
        {/* Supported Chains Strip - Official Logos */}
        <SupportedChains />

        {/* Features Grid - Lazy Loaded */}
        <section className="space-y-8 my-16">
          <h2 className="text-3xl font-bold text-center text-white">Why Developers Choose ChainCheckAPI</h2>
          <LazyFeatureCards />
        </section>
      </div>

      {/* Footer - Homepage Only */}
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "ChainCheckAPI",
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "Cloud/Web",
            "offers": [
              {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD",
                "name": "Free Tier"
              },
              {
                "@type": "Offer",
                "price": "5",
                "priceCurrency": "USD",
                "name": "Premium Tier"
              }
            ],
            "description": "Validate wallet addresses instantly across 100+ networks including Bitcoin, Ethereum, and Solana. The fastest, most affordable crypto validation API."
          })
        }}
      />
    </>
  );
}

