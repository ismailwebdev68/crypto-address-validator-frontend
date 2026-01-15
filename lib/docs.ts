import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const docsDirectory = path.join(process.cwd(), 'content/docs');

export interface Doc {
    slug: string;
    title: string;
    description: string;
    order: number;
    content: string;
}

export function getAllDocs(): Doc[] {
    if (!fs.existsSync(docsDirectory)) {
        return [];
    }
    const fileNames = fs.readdirSync(docsDirectory);
    const allDocsData = fileNames.map((fileName) => {
        const slug = fileName.replace(/\.mdx$/, '');
        const fullPath = path.join(docsDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data, content } = matter(fileContents);

        return {
            slug,
            content,
            title: data.title,
            description: data.description,
            order: data.order || 99,
        };
    });

    return allDocsData.sort((a, b) => a.order - b.order);
}

export function getDocBySlug(slug: string): Doc | undefined {
    const realSlug = slug.replace(/\.mdx$/, '');
    const fullPath = path.join(docsDirectory, `${realSlug}.mdx`);

    if (!fs.existsSync(fullPath)) {
        return undefined;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
        slug: realSlug,
        content,
        title: data.title,
        description: data.description,
        order: data.order || 99,
    };
}
