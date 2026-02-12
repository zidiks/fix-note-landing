import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { DOMAIN } from '@/lib/constants';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locales = ['ru', 'en'];
  const pages = ['', '/features', '/pricing', '/about', '/blog'];
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of pages) {
      entries.push({
        url: `https://${DOMAIN}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === '/blog' ? 'weekly' : 'monthly',
        priority: page === '' ? 1.0 : 0.8,
      });
    }

    // Add blog posts
    const posts = await getAllPosts(locale);
    for (const post of posts) {
      entries.push({
        url: `https://${DOMAIN}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
  }

  return entries;
}
