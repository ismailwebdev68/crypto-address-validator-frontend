import { getDocBySlug, getAllDocs } from '@/lib/docs';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypeHighlight from 'rehype-highlight';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }) {
    const resolvedParams = await params;
    const slug = (resolvedParams.slug && resolvedParams.slug.length > 0) ? resolvedParams.slug[0] : 'intro';
    const doc = getDocBySlug(slug);

    if (!doc) {
        return {
            title: 'Page Not Found',
        };
    }

    return {
        title: doc.title,
        description: doc.description,
        openGraph: {
            title: `${doc.title} - ChainCheckAPI Docs`,
            description: doc.description,
        }
    };
}

export async function generateStaticParams() {
    const docs = getAllDocs();
    return [
        { slug: [] },
        ...docs.map((doc) => ({
            slug: [doc.slug],
        }))
    ];
}

export default async function DocPage({ params }: { params: Promise<{ slug?: string[] }> }) {
    const resolvedParams = await params;
    const slug = (resolvedParams.slug && resolvedParams.slug.length > 0) ? resolvedParams.slug[0] : 'intro';
    const doc = getDocBySlug(slug);

    if (!doc) {
        if (slug === 'intro') return null; // Should exist, but safety
        return notFound();
    }

    const options = {
        mdxOptions: {
            rehypePlugins: [rehypeHighlight],
        },
    };

    return (
        <article className="prose prose-invert max-w-none p-8 selection:bg-vscode-accent selection:text-black">
            {/* Title is usually in md content but we can render it if needed, intro has H1 */}
            {/* <h1 className="text-3xl font-bold mb-4 text-white">{doc.title}</h1> */}
            <MDXRemote source={doc.content} options={options} />
        </article>
    );
}
