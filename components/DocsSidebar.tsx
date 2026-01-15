import Link from 'next/link';
import { getAllDocs } from '@/lib/docs';

export function DocsSidebar() {
    const docs = getAllDocs();

    return (
        <aside className="w-64 border-r border-vscode-border bg-vscode-sidebar fixed h-[calc(100vh-3rem)] overflow-y-auto hidden md:block">
            <div className="p-4">
                <h2 className="font-bold text-sm text-gray-400 uppercase tracking-wider mb-4">Documentation</h2>
                <ul className="space-y-1">
                    {docs.map((doc) => (
                        <li key={doc.slug}>
                            <Link
                                href={`/docs/${doc.slug}`}
                                className="block px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-vscode-hover rounded-md transition-colors"
                            >
                                {doc.title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
}
