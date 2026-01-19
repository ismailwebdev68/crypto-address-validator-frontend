'use client';

import Link from 'next/link';
import { Terminal } from 'lucide-react';

// GitHub Icon
function GitHubIcon() {
    return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-label="GitHub">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
        </svg>
    );
}

// LinkedIn Icon
function LinkedInIcon() {
    return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-label="LinkedIn">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    );
}

// Discord Icon
function DiscordIcon() {
    return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-label="Discord">
            <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
    );
}

// Footer Link Component
interface FooterLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    children: React.ReactNode;
    hasStatus?: boolean;
}

function FooterLink({ href, children, hasStatus, ...props }: FooterLinkProps) {
    const isExternal = href.startsWith('http');

    if (isExternal) {
        return (
            <a
                href={href}
                className="text-gray-400 hover:text-vscode-accent transition-colors duration-200 flex items-center gap-2"
                rel="noopener noreferrer"
                {...props} // This passes target="_blank" correctly
            >
                {children}
                {hasStatus && (
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                )}
            </a>
        );
    }

    return (
        <Link
            href={href}
            className="text-gray-400 hover:text-vscode-accent transition-colors duration-200 flex items-center gap-2"
            {...props}
        >
            {children}
            {hasStatus && (
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            )}
        </Link>
    );
}

// Social Link Component with brand-specific hover colors
function SocialLink({ href, icon, label, hoverColor }: { href: string; icon: React.ReactNode; label: string; hoverColor: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`text-gray-500 ${hoverColor} transition-colors duration-200`}
        >
            {icon}
        </a>
    );
}

export function Footer() {
    return (
        <footer className="border-t border-[var(--card-border)] bg-vscode-bg mt-16">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Column 1: Brand & Social */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2 text-vscode-accent hover:opacity-80 transition-opacity">
                            <Terminal size={20} />
                            <span className="font-bold tracking-wide">ChainCheckAPI</span>
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            The trusted crypto validation layer for developers.
                        </p>
                        <div className="flex items-center gap-4">
                            <SocialLink
                                href="https://github.com/ismailwebdev68"
                                icon={<GitHubIcon />}
                                label="GitHub"
                                hoverColor="hover:text-white"
                            />
                            <SocialLink
                                href="https://www.linkedin.com/in/ismail-shahzad-bb0520329/"
                                icon={<LinkedInIcon />}
                                label="LinkedIn"
                                hoverColor="hover:text-[#0A66C2]"
                            />
                            <SocialLink
                                href="https://discord.com/users/883729784545349655"
                                icon={<DiscordIcon />}
                                label="Discord"
                                hoverColor="hover:text-[#5865F2]"
                            />
                        </div>
                    </div>

                    {/* Column 2: Product */}
                    <div className="space-y-4">
                        <h3 className="text-gray-300 font-semibold text-sm uppercase tracking-wider">
                            Product
                        </h3>
                        <nav className="flex flex-col gap-3 text-sm">
                            <FooterLink href="/#features">Features</FooterLink>
                            <FooterLink href="/pricing">Pricing</FooterLink>
                            <FooterLink href="/docs">Documentation</FooterLink>
                            <FooterLink href="/docs/api-reference">API Reference</FooterLink>
                        </nav>
                    </div>

                    {/* Column 3: Company */}
                    <div className="space-y-4">
                        <h3 className="text-gray-300 font-semibold text-sm uppercase tracking-wider">
                            Company
                        </h3>
                        <nav className="flex flex-col gap-3 text-sm">
                            <FooterLink href="/about">About Us</FooterLink>
                            <FooterLink href="https://chaincheck.hashnode.dev/" target="_blank">Blog</FooterLink>
                            <FooterLink href="/docs/faq/">FAQ and Support</FooterLink>
                        </nav>
                    </div>

                    {/* Column 4: Legal */}
                    <div className="space-y-4">
                        <h3 className="text-gray-300 font-semibold text-sm uppercase tracking-wider">
                            Legal
                        </h3>
                        <nav className="flex flex-col gap-3 text-sm">
                            <FooterLink href="/privacy">Privacy Policy</FooterLink>
                            <FooterLink href="/terms">Terms of Service</FooterLink>
                        </nav>
                    </div>

                </div>
            </div>

            {/* Copyright Bar */}
            <div className="border-t border-[var(--card-border)]">
                <div className="max-w-7xl mx-auto px-8 py-6">
                    <p className="text-center text-gray-500 text-sm">
                        © 2026 ChainCheckAPI. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
