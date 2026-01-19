import { Check } from 'lucide-react';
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
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Simple, Transparent Pricing</h1>
                <p className="text-gray-400 text-lg">Support the development and get higher limits.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                {/* Basic Tier */}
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
                    ctaVariant="ghost"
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
                    ctaVariant="outline"
                />

                {/* Premium Tier */}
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
    ctaVariant = 'ghost',
    highlight = false
}: {
    title: string,
    price: string,
    period: string,
    features: string[],
    cta: string,
    ctaLink: string,
    ctaVariant?: 'primary' | 'outline' | 'ghost',
    highlight?: boolean
}) {
    // Card styling based on highlight state
    const cardClasses = highlight
        ? 'border-[var(--premium-gold)]/30 shadow-[0_0_30px_rgba(255,214,0,0.1)] hover:border-[var(--premium-gold)]/50 hover:shadow-[0_0_40px_rgba(255,214,0,0.15)]'
        : 'border-[var(--card-border)] hover:border-gray-500';

    // Button styling based on variant
    const getButtonClasses = () => {
        switch (ctaVariant) {
            case 'primary':
                // Solid yellow - Premium tier
                return 'bg-[var(--premium-gold)] text-black font-bold hover:bg-yellow-400 shadow-lg shadow-yellow-500/20';
            case 'outline':
                // Outlined yellow - Supporter tier
                return 'border-2 border-[var(--premium-gold)] text-[var(--premium-gold)] hover:bg-[var(--premium-gold)]/10 font-semibold';
            case 'ghost':
            default:
                // Ghost/dark - Basic tier
                return 'bg-[var(--card-border)] text-gray-300 hover:bg-gray-700 font-medium';
        }
    };

    return (
        <div className={`
            relative flex flex-col p-8 rounded-xl border bg-[var(--card-bg)]
            ${cardClasses}
            transition-all duration-300 hover:-translate-y-2
        `}>
            {/* Most Popular Badge */}
            {highlight && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[var(--premium-gold)] text-black text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
                    Most Popular
                </span>
            )}

            {/* Plan Title */}
            <h3 className="text-xl font-bold text-gray-200 mb-4">{title}</h3>

            {/* Price Display - Emphasized */}
            <div className="flex items-baseline mb-8">
                <span className="text-5xl font-bold text-white tracking-tight">{price}</span>
                <span className="text-gray-500 ml-2 text-base">{period}</span>
            </div>

            {/* Feature List with Green Checkmarks */}
            <ul className="flex-1 space-y-4 mb-8">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-300">
                        <Check size={18} className="text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>

            {/* CTA Button */}
            <a
                href={ctaLink}
                target={ctaLink.startsWith('http') ? '_blank' : undefined}
                rel={ctaLink.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`
                    w-full py-3.5 text-center rounded-lg transition-all duration-200
                    ${getButtonClasses()}
                `}
            >
                {cta}
            </a>
        </div>
    );
}
