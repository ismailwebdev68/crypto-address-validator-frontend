import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "ChainCheckAPI Privacy Policy - Learn how we collect, use, and protect your information when using our API and website.",
    openGraph: {
        title: "Privacy Policy - ChainCheckAPI",
        description: "How we handle your data and privacy.",
    }
};

export default function PrivacyPage() {
    return (
        <div className="flex flex-col items-center min-h-[calc(100vh-6rem)] p-8">
            <div className="max-w-3xl w-full">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Privacy Policy
                    </h1>
                    <p className="text-gray-500 text-sm">
                        Last Updated: January 19, 2026
                    </p>
                </div>

                {/* Content */}
                <div className="prose prose-invert max-w-none space-y-10">
                    <Section number="1" title="Introduction">
                        <p>
                            At ChainCheckAPI, we take your privacy seriously. This Privacy Policy explains how we
                            collect, use, and protect your information when you use our API and website.
                        </p>
                    </Section>

                    <Section number="2" title="Information We Collect">
                        <p className="mb-4">
                            We collect the minimum amount of data necessary to provide our service:
                        </p>
                        <ul className="list-disc list-inside space-y-3 text-gray-300">
                            <li>
                                <strong className="text-white">API Usage Data:</strong> We log API requests, including
                                the endpoint accessed, the timestamp, and the HTTP status code. We do not store or
                                track the wallet addresses you validate for profiling purposes. Validation is stateless.
                            </li>
                            <li>
                                <strong className="text-white">Technical Data:</strong> We may collect IP addresses and
                                browser user agents for security monitoring and DDoS protection.
                            </li>
                        </ul>
                    </Section>

                    <Section number="3" title="How We Use Your Information">
                        <ul className="list-disc list-inside space-y-2 text-gray-300">
                            <li>To provide and maintain the Service.</li>
                            <li>To monitor usage and enforce rate limits.</li>
                            <li>To notify you about changes to our service or billing issues.</li>
                            <li>To detect and prevent technical issues or abuse.</li>
                        </ul>
                    </Section>

                    <Section number="4" title="Data Storage and Security">
                        <p>
                            We use industry-standard encryption (SSL/TLS) for all data in transit. Your API keys
                            are encrypted at rest. We do not sell, trade, or rent your personal identification
                            information to others.
                        </p>
                    </Section>

                    <Section number="5" title="Third-Party Services">
                        <p className="mb-4">
                            We may use third-party vendors for specific functionalities:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-gray-300">
                            <li>
                                <strong className="text-white">Hosting:</strong> Oracle Cloud and Vercel.
                            </li>
                        </ul>
                    </Section>

                    <Section number="6" title="Your Rights">
                        <p>
                            You have the right to request access to the personal data we hold about you or request
                            its deletion. To exercise these rights, contact us at{' '}
                            <a href="mailto:support@chaincheckapi.com" className="text-vscode-accent hover:underline">
                                support@chaincheckapi.com
                            </a>.
                        </p>
                    </Section>
                </div>
            </div>
        </div>
    );
}

function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
    return (
        <section className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">
                <span className="text-vscode-accent">{number}.</span> {title}
            </h2>
            <div className="text-gray-300 leading-relaxed">
                {children}
            </div>
        </section>
    );
}
