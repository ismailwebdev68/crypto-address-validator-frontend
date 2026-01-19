'use client';

import { memo } from 'react';

// Official Bitcoin logo SVG path
const BitcoinLogo = memo(function BitcoinLogo() {
    return (
        <svg viewBox="0 0 32 32" className="w-12 h-12" aria-label="Bitcoin logo validation supported">
            <circle cx="16" cy="16" r="16" fill="#F7931A" />
            <path
                fill="#FFFFFF"
                d="M22.5 14.1c.3-2-1.2-3.1-3.3-3.8l.7-2.7-1.6-.4-.7 2.6c-.4-.1-.8-.2-1.3-.3l.7-2.6-1.6-.4-.7 2.7c-.3-.1-.7-.2-1-.2v0l-2.3-.6-.4 1.7s1.2.3 1.2.3c.7.2.8.6.8 1l-.8 3.2c0 0 .1 0 .1 0-.1 0-.1 0-.2 0l-1.1 4.5c-.1.2-.3.5-.8.4 0 0-1.2-.3-1.2-.3l-.8 1.9 2.1.5c.4.1.8.2 1.2.3l-.7 2.7 1.6.4.7-2.7c.5.1.9.2 1.3.3l-.7 2.7 1.6.4.7-2.7c2.9.5 5 .3 5.9-2.3.7-2.1 0-3.3-1.5-4 1.1-.3 1.9-1 2.1-2.5zm-3.8 5.3c-.5 2.1-4 1-5.1.7l.9-3.7c1.1.3 4.7.8 4.2 3zm.5-5.4c-.5 1.9-3.4.9-4.3.7l.8-3.4c.9.2 4 .7 3.5 2.7z"
            />
        </svg>
    );
});

// Official Ethereum logo SVG
const EthereumLogo = memo(function EthereumLogo() {
    return (
        <svg viewBox="0 0 32 32" className="w-12 h-12" aria-label="Ethereum logo validation supported">
            <circle cx="16" cy="16" r="16" fill="#627EEA" />
            <path fill="#FFFFFF" fillOpacity="0.6" d="M16.5 4v8.87l7.5 3.35z" />
            <path fill="#FFFFFF" d="M16.5 4L9 16.22l7.5-3.35z" />
            <path fill="#FFFFFF" fillOpacity="0.6" d="M16.5 21.97v6.03L24 17.62z" />
            <path fill="#FFFFFF" d="M16.5 28V21.97L9 17.62z" />
            <path fill="#FFFFFF" fillOpacity="0.2" d="M16.5 20.57l7.5-4.35-7.5-3.35z" />
            <path fill="#FFFFFF" fillOpacity="0.6" d="M9 16.22l7.5 4.35v-7.7z" />
        </svg>
    );
});

// Official Solana logo SVG - gradient shows on hover due to grayscale-0
const SolanaLogo = memo(function SolanaLogo() {
    return (
        <svg viewBox="0 0 32 32" className="w-12 h-12" aria-label="Solana logo validation supported">
            <circle cx="16" cy="16" r="16" fill="#1E1E1E" />
            <defs>
                <linearGradient id="solana-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00FFA3" />
                    <stop offset="100%" stopColor="#DC1FFF" />
                </linearGradient>
            </defs>
            <path
                fill="url(#solana-gradient)"
                d="M9.5 20.5a.66.66 0 01.47-.19h13.58c.3 0 .44.36.23.56l-2.78 2.78a.66.66 0 01-.47.19H6.95a.33.33 0 01-.23-.56l2.78-2.78zm0-12.64a.68.68 0 01.47-.19h13.58c.3 0 .44.36.23.56l-2.78 2.78a.66.66 0 01-.47.19H6.95a.33.33 0 01-.23-.56l2.78-2.78zm12.03 6.32a.66.66 0 00-.47-.19H7.48a.33.33 0 00-.23.56l2.78 2.78a.66.66 0 00.47.19h13.58c.3 0 .44-.36.23-.56l-2.78-2.78z"
            />
        </svg>
    );
});

// Official Polygon (MATIC) logo SVG
const PolygonLogo = memo(function PolygonLogo() {
    return (
        <svg viewBox="0 0 32 32" className="w-12 h-12" aria-label="Polygon logo validation supported">
            <circle cx="16" cy="16" r="16" fill="#8247E5" />
            <path
                fill="#FFFFFF"
                d="M21.1 12.4c-.4-.2-.9-.2-1.2 0l-2.8 1.7-1.9 1.1-2.8 1.7c-.4.2-.9.2-1.2 0l-2.2-1.3c-.4-.2-.6-.6-.6-1v-2.5c0-.4.2-.8.6-1l2.2-1.3c.4-.2.9-.2 1.2 0l2.2 1.3c.4.2.6.6.6 1v1.7l1.9-1.1V11c0-.4-.2-.8-.6-1l-4-2.4c-.4-.2-.9-.2-1.2 0l-4.1 2.4c-.4.2-.6.6-.6 1v4.8c0 .4.2.8.6 1l4.1 2.4c.4.2.9.2 1.2 0l2.8-1.7 1.9-1.1 2.8-1.7c.4-.2.9-.2 1.2 0l2.2 1.3c.4.2.6.6.6 1v2.5c0 .4-.2.8-.6 1l-2.2 1.3c-.4.2-.9.2-1.2 0l-2.2-1.3c-.4-.2-.6-.6-.6-1v-1.6l-1.9 1.1v1.7c0 .4.2.8.6 1l4.1 2.4c.4.2.9.2 1.2 0l4.1-2.4c.4-.2.6-.6.6-1v-4.8c0-.4-.2-.8-.6-1l-4.1-2.5z"
            />
        </svg>
    );
});

// Official Avalanche logo SVG
const AvalancheLogo = memo(function AvalancheLogo() {
    return (
        <svg viewBox="0 0 32 32" className="w-12 h-12" aria-label="Avalanche logo validation supported">
            <circle cx="16" cy="16" r="16" fill="#E84142" />
            <path
                fill="#FFFFFF"
                d="M20.6 21.5h3c.4 0 .6-.1.8-.3.2-.2.3-.5.3-.8 0-.2-.1-.4-.2-.6l-6.8-12c-.2-.3-.4-.5-.7-.6-.3-.1-.5-.1-.8 0-.3.1-.5.3-.7.6l-1.8 3.2-.1.2c-.3.5-.4 1-.4 1.5 0 .5.1 1 .4 1.5l4.9 8.6c.1.2.3.4.5.5.2.1.4.2.7.2h.9zm-9.3 0h2.2c.3 0 .5-.1.7-.2.2-.1.4-.3.5-.5l1.2-2.1c.2-.3.2-.7 0-1l-1.2-2.1c-.1-.2-.3-.4-.5-.5-.2-.1-.4-.2-.7-.2H11.3c-.3 0-.5.1-.7.2-.2.1-.4.3-.5.5L8.5 18c-.2.3-.2.7 0 1l1.6 2.8c.1.2.3.4.5.5.2.1.4.2.7.2z"
            />
        </svg>
    );
});

// Chain logo component with lazy loading support
interface ChainLogoProps {
    name: string;
    Logo: React.ComponentType;
}

function ChainLogo({ name, Logo }: ChainLogoProps) {
    return (
        <div className="flex flex-col items-center gap-3 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300">
            <div className="w-14 h-14 flex items-center justify-center">
                <Logo />
            </div>
            <span className="text-xs text-gray-500">{name}</span>
        </div>
    );
}

export function SupportedChains() {
    return (
        <section className="py-10 mb-16 border-y border-vscode-border">
            <div className="text-center mb-8">
                <h2 className="text-sm text-gray-500 uppercase tracking-widest">
                    Trusted validation for the world&apos;s top networks
                </h2>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
                <ChainLogo name="Bitcoin" Logo={BitcoinLogo} />
                <ChainLogo name="Ethereum" Logo={EthereumLogo} />
                <ChainLogo name="Solana" Logo={SolanaLogo} />
                <ChainLogo name="Polygon" Logo={PolygonLogo} />
                <ChainLogo name="Avalanche" Logo={AvalancheLogo} />
            </div>
        </section>
    );
}
