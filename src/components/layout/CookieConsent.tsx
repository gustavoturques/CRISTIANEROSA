'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'

const STORAGE_KEY = 'cr-cookie-consent'

export type ConsentValue = 'accepted' | 'essential'

/**
 * Consentimento de cookies. Enquanto a escolha não é feita, os scripts
 * de analytics não são carregados (ver components/analytics/Analytics).
 * O evento `cr-consent-change` avisa o restante da aplicação.
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) setVisible(true)
  }, [])

  useEffect(() => {
    const openPreferences = () => setVisible(true)
    window.addEventListener('cr-open-cookie-preferences', openPreferences)
    return () => window.removeEventListener('cr-open-cookie-preferences', openPreferences)
  }, [])

  const decide = (value: ConsentValue) => {
    window.localStorage.setItem(STORAGE_KEY, value)
    window.dispatchEvent(new CustomEvent('cr-consent-change', { detail: value }))
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Preferências de cookies"
      className="fixed inset-x-0 bottom-0 z-[70] px-4 pb-[calc(var(--mobile-bar-height)+1rem+env(safe-area-inset-bottom))] lg:pb-6"
    >
      {/* Fundo opaco: garante contraste do texto sobre qualquer conteúdo. */}
      <div className="mx-auto max-w-3xl rounded-card border border-linen bg-porcelain p-5 shadow-lifted sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-serif text-lg text-umber-deep">Preferências de cookies</h2>
            <p className="mt-2 text-sm leading-relaxed text-umber-soft">
              Utilizamos cookies essenciais para o funcionamento do site e, com a sua autorização,
              cookies de medição para entender como as páginas são utilizadas. Você pode alterar sua
              escolha a qualquer momento.{' '}
              <Link href="/politicas/cookies" className="underline underline-offset-4 hover:text-umber-deep">
                Política de Cookies
              </Link>
              .
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
            <Button variant="secondary" size="sm" onClick={() => decide('essential')}>
              Apenas essenciais
            </Button>
            <Button variant="primary" size="sm" onClick={() => decide('accepted')}>
              Aceitar
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Link/botão para reabrir o painel (usado no rodapé). */
export function CookiePreferencesButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('cr-open-cookie-preferences'))}
      className="text-left transition-colors hover:text-cream"
    >
      Preferências de cookies
    </button>
  )
}
