import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Terms of Service",
    description: "ChainCheckAPI Terms of Service - Read our terms and conditions for using our crypto address validation API.",
    openGraph: {
        title: "Terms of Service - ChainCheckAPI",
        description: "Terms and conditions for using ChainCheckAPI.",
    }
};

export default function TermsPage() {
    return (
        <div className="flex flex-col items-center min-h-[calc(100vh-6rem)] p-8">
            <div className="max-w-3xl w-full">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Terms of Service
                    </h1>
                    <p className="text-gray-500 text-sm">
                        Last Updated: January 19, 2026
                    </p>
                </div>

                {/* Content */}
                <div className="prose prose-invert max-w-none space-y-10">
                    <Section number="1" title="Acceptance of Terms">
                        <p>
                            By accessing or using the ChainCheckAPI (&ldquo;Service&rdquo;), you agree to be bound by these
                            Terms of Service. If you disagree with any part of the terms, you may not access the Service.
                        </p>
                    </Section>

                    <Section number="2" title="Description of Service">
                        <p>
                            ChainCheckAPI provides a RESTful API for validating cryptocurrency wallet addresses.
                            The Service is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis.
                        </p>
                    </Section>

                    <Section number="3" title="API Usage and Limits">
                        <ul className="list-disc list-inside space-y-3 text-gray-300">
                            <li>
                                <strong className="text-white">Rate Limits:</strong> You agree to respect the rate limits
                                associated with your subscription plan (e.g., Free Tier: 30 requests/hour,
                                Premium: 1,000 requests/hour).
                            </li>
                            <li>
                                <strong className="text-white">Fair Use:</strong> You may not use the API in a manner that
                                exceeds reasonable request volumes, constitutes excessive or abusive usage, or disrupts
                                the Service for other users.
                            </li>
                            <li>
                                <strong className="text-white">Prohibited Actions:</strong> You may not attempt to reverse
                                engineer, scrape, or use the API to facilitate illegal activities, including but not
                                limited to cyberattacks or money laundering.
                            </li>
                        </ul>
                    </Section>

                    <Section number="4" title="Accounts and Keys">
                        <ul className="list-disc list-inside space-y-3 text-gray-300">
                            <li>
                                You are responsible for maintaining the security of your API keys.
                            </li>
                            <li>
                                ChainCheckAPI is not liable for any loss or damage arising from your failure to
                                protect your credentials.
                            </li>
                        </ul>
                    </Section>

                    <Section number="5" title="Payment and Refunds">
                        <ul className="list-disc list-inside space-y-3 text-gray-300">
                            <li>
                                Premium features are billed on a subscription basis (monthly).
                            </li>
                            <li>
                                Payments are non-refundable unless required by law. You may cancel your subscription
                                at any time; access will continue until the end of the billing period.
                            </li>
                        </ul>
                    </Section>

                    <Section number="6" title="Limitation of Liability">
                        <p>
                            To the maximum extent permitted by law, ChainCheckAPI shall not be liable for any indirect,
                            incidental, or consequential damages resulting from the use or inability to use the Service.
                        </p>
                    </Section>

                    <Section number="7" title="Termination">
                        <p>
                            We reserve the right to terminate or suspend your API access immediately, without prior
                            notice, for any breach of these Terms.
                        </p>
                    </Section>

                    <Section number="8" title="Contact Us">
                        <p>
                            If you have any questions about these Terms, please contact us at{' '}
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
