import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { services } from '@/content/services';
import { guides } from '@/content/general';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/', '/about', '/approach', '/services', '/for-families', '/contact', '/recovery-stories', '/privacy', '/terms',
    ...services.map((s) => `/services/${s.slug}`),
    ...guides.map((g) => `/for-families/${g.slug}`),
  ];
  return paths.map((p) => ({
    url: new URL(p, site.url).toString(),
    changeFrequency: p === '/' ? 'weekly' : 'monthly',
    priority: p === '/' ? 1 : p.startsWith('/services') || p === '/contact' ? 0.8 : 0.6,
  }));
}
