'use client'

import { useEffect } from 'react'
import { ExternalButton } from '@/components/ui/Button'
import type { ButtonSize } from '@/components/ui/Button'
import { WhatsApp } from '@/components/ui/Icons'
import type { Course } from '@/data/courses'
import { track } from '@/lib/analytics'
import { hotmartCheckoutUrl, whatsappCourseUrl } from '@/lib/links'

interface CheckoutButtonProps {
  course: Course
  /** Origem do clique, usada no utm_medium e no evento de analytics. */
  medium?: string
  size?: ButtonSize
  fullWidth?: boolean
  label?: string
  /** Dispara o evento course_view uma vez ao montar. */
  trackView?: boolean
}

/**
 * Botão de checkout externo (Hotmart).
 * Abre em nova aba com rel seguro e registra os eventos de conversão.
 * Sem URL cadastrada, cai para o WhatsApp em vez de levar a um link quebrado.
 */
export function CheckoutButton({
  course,
  medium = 'course_page',
  size = 'lg',
  fullWidth = false,
  label = 'Quero acessar',
  trackView = false,
}: CheckoutButtonProps) {
  const url = hotmartCheckoutUrl(course, medium)

  useEffect(() => {
    if (trackView) {
      track('course_view', { course: course.slug, course_name: course.name })
    }
  }, [trackView, course.slug, course.name])

  if (!url) {
    return (
      <ExternalButton
        href={whatsappCourseUrl(course.name)}
        variant="whatsapp"
        size={size}
        fullWidth={fullWidth}
        onClick={() => track('whatsapp_click', { origin: 'course_no_checkout', course: course.slug })}
      >
        <WhatsApp className="h-4 w-4" />
        Consultar oferta
      </ExternalButton>
    )
  }

  return (
    <ExternalButton
      href={url}
      variant="checkout"
      size={size}
      fullWidth={fullWidth}
      withArrow
      onClick={() => {
        track('course_cta_click', { course: course.slug, medium })
        track('hotmart_checkout_click', {
          course: course.slug,
          course_name: course.name,
          product_id: course.hotmart.productId,
          medium,
        })
      }}
    >
      {label}
    </ExternalButton>
  )
}
