import type { MetadataRoute } from 'next';

const base = 'https://www.adxverse.com';
const paths = [
  '', '/about', '/businesses',
  '/businesses/adx-ai', '/businesses/adx-growth',
  '/businesses/adx-digital', '/businesses/adx-nexus',
  '/businesses/adx-studios', '/industries', '/projects',
  '/insights', '/contact',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path.startsWith('/businesses/') ? 0.85 : 0.65,
  }));
}
