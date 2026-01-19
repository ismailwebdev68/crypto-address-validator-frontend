'use client';

import { Network, Zap, DollarSign } from 'lucide-react';
import { memo } from 'react';

// Memoized feature card for performance
const FeatureCard = memo(function FeatureCard({
    icon,
    title,
    description
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-6 rounded-lg hover:border-vscode-accent/50 transition-colors group">
            <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-gray-200 mb-2">{title}</h3>
            <p className="text-gray-400 leading-relaxed">{description}</p>
        </div>
    );
});

export default function FeatureCards() {
    return (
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
    );
}
