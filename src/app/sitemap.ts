import {locales} from '@/data/markets';
import additionalPaths from '@/data/additional-paths.json';
import { MetadataRoute } from 'next';
import { blogArticles } from '@/data/blog-articles';

import catalog from '@/data/enviko-products-91.json';

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.alvokorbiosolution.com';
  const now = Date.now();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products/pharmaceuticals`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/cosmetics`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/food-nutrition`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/agriculture`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/solutions`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  // Include only published blog articles (scheduled posts are omitted).
  const blogPages: MetadataRoute.Sitemap = blogArticles
    .filter((a) => new Date(a.publishDate).getTime() <= now)
    .map((a) => ({
      url: `${baseUrl}/blog/${a.slug}`,
      lastModified: new Date(a.publishDate),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  const products = Array.from(new Set(catalog.products.map(p => p.slug)), slug => ({
    url: baseUrl + '/products/' + encodeURIComponent(slug),
  }));
  const localized = locales.flatMap(locale=>products.map(({url})=>({
    url:baseUrl+'/'+locale+url.slice(baseUrl.length),
  })));
  return [...staticPages, ...locales.map(locale=>({url:baseUrl+'/'+locale+'/about'})), { url: baseUrl + '/catalogue' }, ...[...additionalPaths,'/factory','/resources','/tech','/natural-colors','/de','/es','/fr'].map(path=>({url:baseUrl+path})), ...products, ...localized, ...blogPages];
}
