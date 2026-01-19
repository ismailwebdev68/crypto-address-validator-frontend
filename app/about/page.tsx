import { Metadata } from 'next';
import { Users, Zap, FileText, Eye } from 'lucide-react';

export const metadata: Metadata = {
    title: "About Us",
    description: "Learn about ChainCheckAPI - Built for developers, by developers. We make crypto validation boring so you can build exciting products.",
    openGraph: {
        title: "About Us - ChainCheckAPI",
        description: "Built for developers, by developers.",
    }
};

export default function AboutPage() {
    return (
        <div className="flex flex-col items-center min-h-[calc(100vh-6rem)] p-8">
            <div className="max-w-4xl w-full">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Built for Developers, by Developers.
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        We make crypto validation boring so you can build exciting products.
                    </p>
                </div>

                {/* The Problem */}
                <section className="mb-16">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                            <Users className="w-5 h-5 text-red-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">The Problem</h2>
                    </div>
                    <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-6">
                        <p className="text-gray-300 leading-relaxed">
                            In the world of Web3, validating wallet addresses is a surprisingly complex friction point.
                            Every chain has its own regex standards, checksums, and formatting rules. Developers often
                            waste hours writing custom validation logic or maintaining bloated libraries just to check
                            if an address is valid.
                        </p>
                    </div>
                </section>

                {/* The Solution */}
                <section className="mb-16">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                            <Zap className="w-5 h-5 text-green-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">The Solution</h2>
                    </div>
                    <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-6">
                        <p className="text-gray-300 leading-relaxed mb-4">
                            <strong className="text-white">ChainCheckAPI</strong> was born from a simple idea:
                            <em className="text-vscode-accent"> Validation should be a utility, not a project.</em>
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            We built a lightweight, unified API layer that standardizes address validation across
                            100+ blockchain networks. Whether you are building a crypto exchange, a wallet, or a
                            simple dApp, we provide sub-millisecond validation responses so you can focus on your
                            core product logic.
                        </p>
                    </div>
                </section>

                {/* Our Principles */}
                <section className="mb-16">
                    <h2 className="text-2xl font-bold text-white mb-8">Our Principles</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <PrincipleCard
                            icon={<Zap className="w-6 h-6 text-yellow-400" />}
                            title="Speed is a Feature"
                            description="We obsess over latency. Our validation logic is localized and heavily cached to ensure your API calls never slow down your user experience."
                            color="yellow"
                        />
                        <PrincipleCard
                            icon={<FileText className="w-6 h-6 text-blue-400" />}
                            title="Simplicity First"
                            description="No complex SDKs required. A simple curl request is all you need to get started."
                            color="blue"
                        />
                        <PrincipleCard
                            icon={<Eye className="w-6 h-6 text-purple-400" />}
                            title="Transparency"
                            description="We believe in fair pricing and clear documentation. No hidden limits, no surprise bills."
                            color="purple"
                        />
                    </div>
                </section>
            </div>
        </div>
    );
}

function PrincipleCard({
    icon,
    title,
    description,
    color
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
    color: 'yellow' | 'blue' | 'purple';
}) {
    const colorClasses = {
        yellow: 'bg-yellow-500/10 border-yellow-500/20',
        blue: 'bg-blue-500/10 border-blue-500/20',
        purple: 'bg-purple-500/10 border-purple-500/20',
    };

    return (
        <div className={`${colorClasses[color]} border rounded-xl p-6 hover:-translate-y-1 transition-transform`}>
            <div className="mb-4">{icon}</div>
            <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
        </div>
    );
}
