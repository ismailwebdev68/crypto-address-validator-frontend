import { Check, X } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Pricing Plans",
    description: "Affordable crypto address validation. Free tier available. Upgrade for high-volume enterprise limits.",
    openGraph: {
        title: "Pricing - ChainCheckAPI",
        description: "Start for free. Scale to millions of validations.",
    }
};

export default function PricingPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-6rem)] p-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h1>
                <p className="text-gray-400">Support the development and get higher limits.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                {/* Hacker Tier */}
                <PricingCard
                    title="Basic"
                    price="$0"
                    period="/month"
                    features={[
                        "30 requests / hour",
                        "Public IP Rate Limiting",
                        "100+ Chains Supported",
                        "Community Support"
                    ]}
                    cta="Start Building"
                    ctaLink="/docs"
                    ctaVariant="outline"
                />

                {/* Supporter Tier */}
                <PricingCard
                    title="Supporter"
                    price="$1"
                    period="/month"
                    features={[
                        "Everything in Free",
                        "Priority Support",
                        "Support Project Development",
                        "Good Karma ✨"
                    ]}
                    cta="Become a Supporter"
                    ctaLink="https://www.patreon.com/15413123/join"
                    ctaVariant="primary"

                />

                {/* Pro Tier */}
                <PricingCard
                    title="Premium"
                    price="$5"
                    period="/month"
                    features={[
                        "1,000 requests / hour",
                        "API Key Authentication",
                        "Commercial Usage",
                        "Private Email Support"
                    ]}
                    cta="Get Premium"
                    ctaLink="https://www.patreon.com/15413123/join"
                    ctaVariant="primary"
                    highlight
                />
            </div>
        </div>
    );
}

function PricingCard({
    title,
    price,
    period,
    features,
    cta,
    ctaLink,
    ctaVariant = 'outline',
    highlight = false
}: {
    title: string,
    price: string,
    period: string,
    features: string[],
    cta: string,
    ctaLink: string,
    ctaVariant?: 'primary' | 'outline',
    highlight?: boolean
}) {
    return (
        <div className={`
      relative flex flex-col p-8 rounded-xl border bg-vscode-sidebar
      ${highlight ? 'border-vscode-accent shadow-[0_0_20px_rgba(247,223,30,0.1)]' : 'border-vscode-border'}
      transition-transform hover:-translate-y-1
    `}>
            {highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-vscode-accent text-black text-xs font-bold rounded-full">
                    MOST POPULAR
                </span>
            )}

            <h3 className="text-xl font-bold text-gray-200 mb-2">{title}</h3>
            <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold text-white">{price}</span>
                <span className="text-gray-500 ml-1">{period}</span>
            </div>

            <ul className="flex-1 space-y-4 mb-8">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-300">
                        <Check size={16} className="text-vscode-accent mr-2 mt-0.5" />
                        {feature}
                    </li>
                ))}
            </ul>

            <a
                href={ctaLink}
                target={ctaLink.startsWith('http') ? '_blank' : undefined}
                rel={ctaLink.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`
          w-full py-3 text-center rounded font-bold transition-colors
          ${ctaVariant === 'primary'
                        ? 'bg-vscode-accent text-black hover:opacity-90'
                        : 'border border-vscode-border text-white hover:bg-vscode-border'}
        `}
            >
                {cta}
            </a>
        </div>
    );
}
