'use client'

import { useEffect, useState } from 'react'
import { WhatsApp } from '@/components/ui/Icons'
import { track } from '@/lib/analytics'
import { whatsappUrlFor } from '@/lib/links'
import { cn } from '@/lib/utils'

/**
 * Botão flutuante de suporte. Aparece após o primeiro scroll para não
 * competir com a hero e fica acima da barra fixa no mobile.
 */
export function WhatsAppButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={whatsappUrlFor('default')}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_click', { origin: 'floating_button' })}
      aria-label="Falar com Cristiane Rosa pelo WhatsApp"
      className={cn(
        'fixed right-4 z-40 grid h-13 w-13 touch-target place-items-center rounded-full border border-taupe/20 bg-white text-taupe shadow-lifted transition-all duration-300 ease-editorial hover:bg-cream hover:text-umber-deep',
        'bottom-[calc(var(--mobile-bar-height)+1rem+env(safe-area-inset-bottom))] lg:bottom-6 lg:right-6',
        'h-12 w-12',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <WhatsApp className="h-6 w-6" />
    </a>
  )
}
