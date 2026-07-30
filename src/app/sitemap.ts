import type { MetadataRoute } from 'next'
import { courses } from '@/data/courses'
import { services } from '@/data/services'
import { legalNav, siteConfig } from '@/data/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const url = (path: string) => new URL(path, siteConfig.url).toString()

  const staticPages: MetadataRoute.Sitemap = [
    { url: url('/'), lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: url('/sobre'), lastModified: now, changeFrequency: 'yearly', priority: 0.8 },
    { url: url('/procedimentos'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/resultados'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/agendamento'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/mentoria'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/cursos'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: url('/duvidas'), lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: url('/contato'), lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
  ]

  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: url(`/procedimentos/${service.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const coursePages: MetadataRoute.Sitemap = courses.map((course) => ({
    url: url(`/cursos/${course.slug}`),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const legalPages: MetadataRoute.Sitemap = legalNav.map((item) => ({
    url: url(item.href),
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.3,
  }))

  return [...staticPages, ...servicePages, ...coursePages, ...legalPages]
}
