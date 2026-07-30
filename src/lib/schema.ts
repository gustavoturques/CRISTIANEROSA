/**
 * ====================================================================
 * DADOS ESTRUTURADOS (schema.org)
 * --------------------------------------------------------------------
 * Usamos LocalBusiness (e NÃO MedicalClinic), conforme orientação:
 * o schema médico só deve ser usado por estabelecimentos legalmente
 * classificados e autorizados como tal.
 * ====================================================================
 */

import { siteConfig } from '@/data/site-config'
import type { Service } from '@/data/services'
import type { Course } from '@/data/courses'
import type { Faq } from '@/data/faqs'

const absolute = (path: string) => new URL(path, siteConfig.url).toString()

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteConfig.url}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: absolute(siteConfig.ogImage),
    email: siteConfig.contact.email,
    telephone: `+${siteConfig.contact.whatsapp}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    sameAs: [siteConfig.contact.instagram].filter(Boolean),
    openingHours: siteConfig.businessHours.map((entry) => `${entry.days} ${entry.hours}`),
    priceRange: '$$',
  }
}

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteConfig.url}/#person`,
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.tagline,
    url: siteConfig.url,
    image: absolute(siteConfig.portrait),
    worksFor: { '@id': `${siteConfig.url}/#business` },
    sameAs: [siteConfig.contact.instagram].filter(Boolean),
  }
}

export function serviceSchema(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.shortDescription,
    serviceType: service.name,
    url: absolute(`/procedimentos/${service.slug}`),
    provider: { '@id': `${siteConfig.url}/#business` },
    areaServed: siteConfig.address.city,
  }
}

export function courseSchema(course: Course) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.promise,
    url: absolute(`/cursos/${course.slug}`),
    provider: {
      '@type': 'Person',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: course.accessDuration,
    },
  }
}

export function faqSchema(items: Faq[] | { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  }
}
