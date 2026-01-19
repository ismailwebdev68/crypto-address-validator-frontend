'use client';

import { useState } from 'react';
import { Send, Download, Loader2, Check, X } from 'lucide-react';

const API_BASE = 'https://api.chaincheckapi.com';

type TabType = 'raw' | 'easy';

function TabbedOutput({
    result,
    activeTab,
    onTabChange,
    easyViewContent
}: {
    result: Record<string, unknown> | null;
    activeTab: TabType;
    onTabChange: (tab: TabType) => void;
    easyViewContent: React.ReactNode;
}) {
    if (!result) return null;

    return (
        <div className="mt-6 animate-in fade-in duration-300">
            {/* Tabs */}
            <div className="flex border-b border-vscode-border">
                <button
                    onClick={() => onTabChange('raw')}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'raw'
                        ? 'text-vscode-accent border-b-2 border-vscode-accent'
                        : 'text-gray-400 hover:text-white'
                        }`}
                >
                    Raw JSON
                </button>
                <button
                    onClick={() => onTabChange('easy')}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'easy'
                        ? 'text-vscode-accent border-b-2 border-vscode-accent'
                        : 'text-gray-400 hover:text-white'
                        }`}
                >
                    Easy View
                </button>
            </div>

            {/* Content */}
            <div className="mt-4">
                {activeTab === 'raw' ? (
                    <div className="bg-[#1e1e1e] border border-vscode-border rounded-lg overflow-hidden">
                        <div className="flex items-center gap-2 px-4 py-2 bg-[#252526] border-b border-vscode-border">
                            <span className="w-3 h-3 rounded-full bg-red-500"></span>
                            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                            <span className="w-3 h-3 rounded-full bg-green-500"></span>
                            <span className="ml-2 text-xs text-gray-500 font-mono">response.json</span>
                        </div>
                        <pre className="p-4 text-sm font-mono text-[#d4d4d4] overflow-x-auto max-h-80">
                            <code>{JSON.stringify(result, null, 2)}</code>
                        </pre>
                    </div>
                ) : (
                    <div className="bg-vscode-sidebar border border-vscode-border rounded-lg p-4">
                        {easyViewContent}
                    </div>
                )}
            </div>
        </div>
    );
}

export function LiveDemo() {
    // Chains state
    const [chainsResult, setChainsResult] = useState<Record<string, unknown> | null>(null);
    const [chainsLoading, setChainsLoading] = useState(false);
    const [chainsTab, setChainsTab] = useState<TabType>('raw');

    // Validate state
    const [chain, setChain] = useState('ETH');
    const [address, setAddress] = useState('0x94117573F3B417FE56F609C75E3d78626dA6DbD1');
    const [validateResult, setValidateResult] = useState<Record<string, unknown> | null>(null);
    const [validateLoading, setValidateLoading] = useState(false);
    const [validateTab, setValidateTab] = useState<TabType>('raw');

    const handleFetchChains = () => {
        setChainsLoading(true);
        fetch(`${API_BASE}/v1/chains`)
            .then(res => res.json())
            .then(data => {
                setChainsResult(data);
                setChainsLoading(false);
            });
    };

    const handleValidate = () => {
        setValidateLoading(true);
        fetch(`${API_BASE}/v1/validate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chain, address })
        })
            .then(res => res.json())
            .then(data => {
                setValidateResult(data);
                setValidateLoading(false);
            });
    };

    // Easy view for chains
    const chainsEasyView = chainsResult && Array.isArray((chainsResult as { data?: string[] }).data) ? (
        <div>
            <p className="text-gray-400 mb-3">
                <span className="text-white font-bold">{((chainsResult as { count?: number }).count) || 0}</span> supported chains:
            </p>
            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto">
                {((chainsResult as { data: string[] }).data).map((c: string) => (
                    <span key={c} className="px-2 py-1 bg-vscode-bg border border-vscode-border rounded text-xs font-mono text-gray-300">
                        {c}
                    </span>
                ))}
            </div>
        </div>
    ) : (
        <p className="text-gray-400">No chain data available</p>
    );

    // Easy view for validate
    const validateEasyView = validateResult ? (
        <div className="space-y-3">
            {'valid' in validateResult ? (
                <>
                    <div className="flex items-center gap-2">
                        <span className="text-gray-400">Status:</span>
                        {validateResult.valid ? (
                            <span className="flex items-center gap-1 text-green-400 font-medium">
                                <Check size={16} /> Valid
                            </span>
                        ) : (
                            <span className="flex items-center gap-1 text-red-400 font-medium">
                                <X size={16} /> Invalid
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-gray-400">Chain:</span>
                        <span className="text-white font-mono">{String(validateResult.chain || 'N/A')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-gray-400">Address:</span>
                        <span className="text-white font-mono text-sm truncate max-w-xs">{String(validateResult.address || 'N/A')}</span>
                    </div>
                    {'usage_left' in validateResult && (
                        <div className="flex items-center gap-2">
                            <span className="text-gray-400">Requests left:</span>
                            <span className="text-vscode-accent font-mono">{String(validateResult.usage_left)}</span>
                        </div>
                    )}
                </>
            ) : (
                <div className="text-gray-400">
                    {validateResult.error ? (
                        <span className="text-red-400">Error: {String(validateResult.error)}</span>
                    ) : (
                        'API response received'
                    )}
                </div>
            )}
        </div>
    ) : null;

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8">
            {/* Section 1: GET /v1/chains */}
            <section className="bg-vscode-sidebar border border-vscode-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-white">GET /v1/chains</h3>
                        <p className="text-sm text-gray-400">Fetch all supported blockchain networks</p>
                    </div>
                    <button
                        onClick={handleFetchChains}
                        disabled={chainsLoading}
                        className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                        {chainsLoading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                        Fetch Chains
                    </button>
                </div>

                <TabbedOutput
                    result={chainsResult}
                    activeTab={chainsTab}
                    onTabChange={setChainsTab}
                    easyViewContent={chainsEasyView}
                />
            </section>

            {/* Section 2: POST /v1/validate */}
            <section className="bg-vscode-sidebar border border-vscode-border rounded-xl p-6">
                <div className="mb-4">
                    <h3 className="text-lg font-bold text-white">POST /v1/validate</h3>
                    <p className="text-sm text-gray-400">Validate a cryptocurrency address (default values are added)</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <input
                        type="text"
                        value={chain}
                        onChange={(e) => setChain(e.target.value)}
                        placeholder="e.g., ETH"
                        className="w-full sm:w-32 px-4 py-3 bg-vscode-bg border border-vscode-border rounded text-white font-mono placeholder:text-gray-500 focus:border-vscode-accent focus:outline-none"
                    />
                    <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Enter wallet address..."
                        className="flex-1 px-4 py-3 bg-vscode-bg border border-vscode-border rounded text-white font-mono placeholder:text-gray-500 focus:border-vscode-accent focus:outline-none"
                    />
                    <button
                        onClick={handleValidate}
                        disabled={validateLoading}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-vscode-accent text-black font-bold rounded hover:opacity-90 transition-all disabled:opacity-50"
                    >
                        {validateLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                        Validate
                    </button>
                </div>

                <TabbedOutput
                    result={validateResult}
                    activeTab={validateTab}
                    onTabChange={setValidateTab}
                    easyViewContent={validateEasyView}
                />
            </section>
        </div>
    );
}
