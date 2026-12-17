import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { courses, getLessonSummaries } from '@/data/courses';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: 'weekly', priority: 1 },
    ...courses.flatMap((c) => [
      { url: `${siteConfig.url}/${c.id}`, changeFrequency: 'weekly' as const, priority: 0.8 },
      ...getLessonSummaries(c)
        .filter((l) => l.available)
        .map((l) => ({
          url: `${siteConfig.url}/${c.id}/bai/${l.id}`,
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        })),
    ]),
  ];
}
