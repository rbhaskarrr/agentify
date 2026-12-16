import { MetadataRoute } from 'next'
import { AGENTS } from './agents-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://agentify.pages.dev'
  return [
    { url: base, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    ...AGENTS.map((a) => ({ url: `${base}/agents/${a.slug}/`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 })),
  ]
}
