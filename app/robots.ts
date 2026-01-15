import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/private/', '/api/'], // Example disallow
        },
        sitemap: 'https://chaincheckapi.com/sitemap.xml',
    };
}
