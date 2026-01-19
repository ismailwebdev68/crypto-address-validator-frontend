import { Metadata } from 'next';
import { LiveDemo } from '@/components/LiveDemo';

export const metadata: Metadata = {
    title: "API Playground",
    description: "Test ChainCheckAPI endpoints interactively. Explore supported chains and validate addresses instantly.",
    openGraph: {
        title: "API Playground - ChainCheckAPI",
        description: "Interactive API testing. No signup required.",
    }
};

export default function DemoPage() {
    return (
        <div className="flex flex-col items-center min-h-[calc(100vh-3rem)] p-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    API <span className="text-vscode-accent">Playground</span>
                </h1>
                <p className="text-gray-400 text-lg max-w-xl mx-auto">
                    Test both endpoints interactively. No signup required.
                </p>
            </div>

            <LiveDemo />

            <p className="mt-12 text-gray-500 text-sm">
                Using the free tier (30 requests/hour). <a href="/pricing" className="text-vscode-accent hover:underline">Upgrade</a> for higher limits.
            </p>
        </div>
    );
}
