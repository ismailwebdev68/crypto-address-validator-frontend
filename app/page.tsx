import Link from 'next/link';
import { Network, Zap, DollarSign, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-3rem)] p-8 max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center space-y-8 mb-20 animate-in fade-in zoom-in duration-500">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
            ChainCheck<span className="text-vscode-accent">API</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 font-mono">
            The Lightweight Crypto Validation Layer.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/docs"
            className="flex items-center justify-center gap-2 px-8 py-3 bg-vscode-accent text-black font-bold rounded hover:opacity-90 transition-all active:scale-95"
          >
            Read the Docs
            <ArrowRight size={18} />
          </Link>
          <Link
            href="/pricing"
            className="flex items-center justify-center gap-2 px-8 py-3 border border-vscode-accent text-vscode-accent font-bold rounded hover:bg-vscode-accent/10 transition-all active:scale-95"
          >
            Get Premium
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        <FeatureCard
          icon={<Network size={32} className="text-blue-400" />}
          title="Multi-Chain"
          description="Support for over 100+ networks including Bitcoin, Ethereum, Solana, and more."
        />
        <FeatureCard
          icon={<Zap size={32} className="text-vscode-accent" />}
          title="High Performance"
          description="Sub-millisecond validation response times with lightweight localized logic."
        />
        <FeatureCard
          icon={<DollarSign size={32} className="text-green-400" />}
          title="Affordable"
          description="Generous free tier (30/hr) and affordable premium plans for high volume."
        />
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-vscode-sidebar border border-vscode-border p-6 rounded-lg hover:border-vscode-accent/50 transition-colors group">
      <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <h3 className="text-xl font-bold text-gray-200 mb-2">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}
