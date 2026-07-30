import type { Metadata } from 'next'
import { siteConfig } from '@/data/site-config'

interface PageMetaInput {
  title: string
  description: string
  path: string
  image?: string
  noIndex?: boolean
}

/** Gera os metadados de uma página com canonical e Open Graph. */
export function pageMetadata({
  title,
  description,
  path,
  image = siteConfig.ogImage,
  noIndex = false,
}: PageMetaInput): Metadata {
  const url = new URL(path, siteConfig.url).toString()

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      url,
      title,
      description,
      siteName: siteConfig.name,
      images: [{ url: new URL(image, siteConfig.url).toString(), width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [new URL(image, siteConfig.url).toString()],
    },
  }
}
