/**
 * ====================================================================
 * EVENTOS DE CONVERSÃO
 * --------------------------------------------------------------------
 * Os eventos são enviados para o dataLayer (GTM) e para o gtag (GA4)
 * quando essas ferramentas estiverem configuradas. Sem configuração,
 * as chamadas simplesmente não fazem nada — nenhum erro é lançado.
 * ====================================================================
 */

export type AnalyticsEvent =
  | 'course_view'
  | 'course_cta_click'
  | 'hotmart_checkout_click'
  | 'mentorship_application_start'
  | 'mentorship_application_submit'
  | 'booking_start'
  | 'booking_complete'
  | 'whatsapp_click'
  | 'service_view'
  | 'maps_click'

type EventPayload = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export function track(event: AnalyticsEvent, payload: EventPayload = {}): void {
  if (typeof window === 'undefined') return

  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ event, ...payload })

  window.gtag?.('event', event, payload)

  const metaEventMap: Partial<Record<AnalyticsEvent, string>> = {
    hotmart_checkout_click: 'InitiateCheckout',
    booking_complete: 'Schedule',
    mentorship_application_submit: 'Lead',
    whatsapp_click: 'Contact',
  }
  const metaEvent = metaEventMap[event]
  if (metaEvent) {
    window.fbq?.('track', metaEvent, payload)
  }
}
