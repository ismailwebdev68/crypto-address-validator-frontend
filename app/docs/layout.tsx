import { DocsSidebar } from '@/components/DocsSidebar';

export default function DocsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex">
            <DocsSidebar />
            <div className="flex-1 md:ml-64 min-h-[calc(100vh-3rem)]">
                {children}
            </div>
        </div>
    );
}
