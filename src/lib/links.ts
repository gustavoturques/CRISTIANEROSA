import { siteConfig } from '@/data/site-config'
import type { Course } from '@/data/courses'

/* ------------------------------------------------------------------ */
/* WhatsApp                                                            */
/* ------------------------------------------------------------------ */

/** Mensagens pré-preenchidas usadas nos botões contextuais. */
export const whatsappMessages = {
  default: 'Olá, Cristiane. Cheguei pelo site e gostaria de mais informações.',
  evaluation: 'Olá, Cristiane. Gostaria de tirar uma dúvida sobre a avaliação estética.',
  mentorship: 'Olá, Cristiane. Gostaria de saber mais sobre a mentoria presencial.',
  course: 'Olá, Cristiane. Vi o curso no site e gostaria de mais informações.',
  booking: 'Olá, Cristiane. Preciso de ajuda com o agendamento pelo site.',
  location: 'Olá, Cristiane. Gostaria de confirmar o endereço do atendimento.',
  reschedule: 'Olá, Cristiane. Preciso remarcar o meu horário.',
} as const

export type WhatsappMessageKey = keyof typeof whatsappMessages

export function whatsappUrl(message: string = whatsappMessages.default): string {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function whatsappUrlFor(key: WhatsappMessageKey): string {
  return whatsappUrl(whatsappMessages[key])
}

/** Mensagem contextual para um curso específico. */
export function whatsappCourseUrl(courseName: string): string {
  return whatsappUrl(
    `Olá, Cristiane. Vi o curso "${courseName}" no site e gostaria de mais informações.`,
  )
}

/* ------------------------------------------------------------------ */
/* Hotmart                                                             */
/* ------------------------------------------------------------------ */

/**
 * Monta a URL de checkout com os parâmetros de campanha (UTM) e, quando
 * configurado, o parâmetro de afiliado. Se a URL do curso não estiver
 * preenchida, devolve string vazia — a interface trata esse caso.
 */
export function hotmartCheckoutUrl(course: Course, medium = 'catalogo'): string {
  const base = course.hotmart.checkoutUrl?.trim()
  if (!base) return ''

  try {
    const url = new URL(base)
    url.searchParams.set('utm_source', siteConfig.hotmart.defaultUtm.utm_source)
    url.searchParams.set('utm_medium', medium)
    url.searchParams.set('utm_campaign', course.hotmart.campaign)

    if (siteConfig.hotmart.affiliateParam) {
      const [key, value] = siteConfig.hotmart.affiliateParam.split('=')
      if (key && value) url.searchParams.set(key, value)
    }

    return url.toString()
  } catch {
    return base
  }
}

/* ------------------------------------------------------------------ */
/* Agendamento                                                         */
/* ------------------------------------------------------------------ */

export type BookingProvider = 'cal' | 'calendly' | 'fallback'

export function getBookingProvider(): BookingProvider {
  if (siteConfig.booking.calComUrl) return 'cal'
  if (siteConfig.booking.calendlyUrl) return 'calendly'
  return 'fallback'
}

export function getBookingEmbedUrl(): string {
  if (siteConfig.booking.calComUrl) return siteConfig.booking.calComUrl
  if (siteConfig.booking.calendlyUrl) return siteConfig.booking.calendlyUrl
  return ''
}
