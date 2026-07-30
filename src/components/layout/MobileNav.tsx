'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/layout/Logo'
import { LinkButton } from '@/components/ui/Button'
import { Close, Instagram, MapPin, Menu, WhatsApp } from '@/components/ui/Icons'
import { mainNav, siteConfig } from '@/data/site-config'
import { track } from '@/lib/analytics'
import { whatsappUrlFor } from '@/lib/links'
import { cn } from '@/lib/utils'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  /* Fecha ao navegar. */
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  /* Trava o scroll do corpo, fecha no Esc e devolve o foco ao gatilho. */
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return

      /* Mantém o foco dentro do painel enquanto ele estiver aberto. */
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!focusables?.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    panelRef.current?.querySelector<HTMLElement>('a[href], button')?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Abrir menu de navegação"
        aria-expanded={open}
        aria-haspopup="dialog"
        className="grid h-11 w-11 touch-target place-items-center rounded-full border border-taupe/25 bg-white/70 text-umber transition-colors hover:border-taupe hover:bg-cream lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <button
            type="button"
            aria-label="Fechar menu"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-umber-deep/35 backdrop-blur-sm animate-fade-in"
          />

          <div
            ref={panelRef}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-porcelain shadow-lifted animate-fade-up"
          >
            <div className="flex h-[var(--header-height)] shrink-0 items-center justify-between border-b border-linen px-5">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
                className="grid h-11 w-11 touch-target place-items-center rounded-full border border-sand text-umber transition-colors hover:bg-cream"
              >
                <Close className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Navegação principal" className="flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1">
                {mainNav.map((item) => {
                  const active =
                    item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex touch-target items-center justify-between rounded-xl px-4 py-3.5 font-serif text-xl transition-colors',
                          active ? 'bg-cream text-umber-deep' : 'text-umber hover:bg-cream/70',
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>

              <div className="hairline my-6" />

              <ul className="space-y-1">
                <li>
                  <Link
                    href="/duvidas"
                    className="flex touch-target items-center rounded-xl px-4 py-3 text-sm text-umber-soft transition-colors hover:bg-cream/70"
                  >
                    Dúvidas frequentes
                  </Link>
                </li>
                <li>
                  <a
                    href={siteConfig.hotmart.studentAreaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex touch-target items-center rounded-xl px-4 py-3 text-sm text-umber-soft transition-colors hover:bg-cream/70"
                  >
                    Área do aluno (Hotmart)
                  </a>
                </li>
              </ul>
            </nav>

            <div className="shrink-0 space-y-4 border-t border-linen bg-cream/60 px-5 pb-6 pt-5">
              <LinkButton
                href="/agendamento"
                variant="primary"
                fullWidth
                withArrow
                onClick={() => track('booking_start', { origin: 'mobile_menu' })}
              >
                Agendar avaliação
              </LinkButton>

              <div className="flex items-center justify-center gap-3">
                <a
                  href={whatsappUrlFor('default')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('whatsapp_click', { origin: 'mobile_menu' })}
                  aria-label="Falar pelo WhatsApp"
                  className="grid h-11 w-11 touch-target place-items-center rounded-full border border-sand bg-white text-taupe transition-colors hover:border-taupe hover:text-umber"
                >
                  <WhatsApp className="h-5 w-5" />
                </a>
                <a
                  href={siteConfig.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil no Instagram"
                  className="grid h-11 w-11 touch-target place-items-center rounded-full border border-sand bg-white text-taupe transition-colors hover:border-taupe hover:text-umber"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('maps_click', { origin: 'mobile_menu' })}
                  aria-label="Abrir localização no Google Maps"
                  className="grid h-11 w-11 touch-target place-items-center rounded-full border border-sand bg-white text-taupe transition-colors hover:border-taupe hover:text-umber"
                >
                  <MapPin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
