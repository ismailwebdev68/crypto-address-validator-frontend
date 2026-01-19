'use client';

export function CodePreview() {
    return (
        <div className="w-full max-w-lg rounded-lg overflow-hidden shadow-2xl shadow-black/50 border border-[var(--card-border)]">
            {/* Window Chrome */}
            <div className="bg-[var(--code-header)] px-4 py-3 flex items-center justify-between border-b border-[var(--card-border)]">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-gray-500 font-mono">api-example.sh</span>
                <div className="w-16" /> {/* Spacer for centering */}
            </div>

            {/* Code Content */}
            <div className="bg-[var(--code-bg)] p-5 font-mono text-sm leading-relaxed overflow-x-auto">
                {/* Request Section */}
                <div className="mb-6">
                    <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">Request</div>
                    <div className="space-y-1">
                        <div>
                            <span className="text-purple-400">POST</span>{' '}
                            <span className="text-blue-400">/v1/validate</span>
                        </div>
                        <div className="text-gray-500">{'{'}</div>
                        <div className="pl-4">
                            <span className="text-cyan-400">&quot;address&quot;</span>
                            <span className="text-gray-400">: </span>
                            <span className="text-amber-300">&quot;0x742d35Cc...f44cb&quot;</span>
                            <span className="text-gray-400">,</span>
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">&quot;chain&quot;</span>
                            <span className="text-gray-400">: </span>
                            <span className="text-amber-300">&quot;ETH&quot;</span>
                        </div>
                        <div className="text-gray-500">{'}'}</div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[var(--card-border)] my-4" />

                {/* Response Section */}
                <div>
                    <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">Response</div>
                    <div className="space-y-1">
                        <div className="text-gray-500">{'{'}</div>
                        <div className="pl-4">
                            <span className="text-cyan-400">&quot;chain&quot;</span>
                            <span className="text-gray-400">: </span>
                            <span className="text-amber-300">&quot;ETH&quot;</span>
                            <span className="text-gray-400">,</span>
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">&quot;address&quot;</span>
                            <span className="text-gray-400">: </span>
                            <span className="text-amber-300">&quot;0x742d35Cc...f44cb&quot;</span>
                            <span className="text-gray-400">,</span>
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">&quot;valid&quot;</span>
                            <span className="text-gray-400">: </span>
                            <span className="text-green-400">true</span>
                            <span className="text-gray-400">,</span>
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">&quot;usage_left&quot;</span>
                            <span className="text-gray-400">: </span>
                            <span className="text-amber-300">&quot;99&quot;</span>
                            <span className="text-gray-400">,</span>
                        </div>

                        <div className="text-gray-500">{'}'}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
