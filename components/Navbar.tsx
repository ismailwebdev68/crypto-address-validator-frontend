'use client';

import Link from 'next/link';
import { Terminal, Book, CreditCard, Menu, X, Crown } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="h-12 border-b border-vscode-border bg-vscode-sidebar flex items-center justify-between px-4 fixed top-0 w-full z-50">
            <div className="flex items-center gap-2">
                <Link href="/" className="flex items-center gap-2 text-vscode-accent hover:opacity-80 transition-opacity">
                    <Terminal size={18} />
                    <span className="font-bold text-sm tracking-wide">ChainCheckAPI</span>
                </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
                <NavLink href="/" icon={null} label="Home" />
                <NavLink href="/docs" icon={<Book size={14} />} label="Docs" />
                <NavLink href="/pricing" icon={<CreditCard size={14} />} label="Pricing" />

                {/* Status Indicator
                <div className="flex items-center gap-1.5 text-xs text-gray-400 border-l border-vscode-border pl-6">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span>99.9% Uptime</span>
                </div> */}

                {/* Get Premium Button */}
                <Link
                    href="/pricing"
                    className="flex items-center gap-1.5 px-4 py-1.5 text-sm font-semibold border border-[var(--premium-gold)] text-[var(--premium-gold)] rounded hover:bg-[var(--premium-gold)] hover:text-black transition-colors"
                >
                    <Crown size={14} />
                    Get Premium
                </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
                className="md:hidden text-gray-400 hover:text-white"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="absolute top-12 left-0 w-full bg-vscode-sidebar border-b border-vscode-border p-4 flex flex-col gap-4 md:hidden shadow-lg animate-in slide-in-from-top-2">
                    <NavLink href="/" icon={null} label="Home" onClick={() => setIsOpen(false)} />
                    <NavLink href="/docs" icon={<Book size={14} />} label="Docs" onClick={() => setIsOpen(false)} />
                    <NavLink href="/pricing" icon={<CreditCard size={14} />} label="Pricing" onClick={() => setIsOpen(false)} />

                    {/* Mobile Status Indicator */}
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 pt-2 border-t border-vscode-border">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span>99.9% Uptime</span>
                    </div>

                    {/* Mobile Get Premium Button */}
                    <Link
                        href="/pricing"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold border border-[var(--premium-gold)] text-[var(--premium-gold)] rounded hover:bg-[var(--premium-gold)] hover:text-black transition-colors"
                    >
                        <Crown size={14} />
                        Get Premium
                    </Link>
                </div>
            )}
        </nav>
    );
}

function NavLink({ href, icon, label, onClick }: { href: string, icon: React.ReactNode, label: string, onClick?: () => void }) {
    return (
        <Link
            href={href}
            className="hover:text-vscode-accent flex items-center gap-2 transition-colors py-2 md:py-0"
            onClick={onClick}
        >
            {icon}
            <span>{label}</span>
        </Link>
    );
}

