'use client'

import { useEffect, useState } from 'react'
import { SelectField, TextAreaField, TextField } from '@/components/forms/FormField'
import { Button, ExternalButton } from '@/components/ui/Button'
import { Check, WhatsApp } from '@/components/ui/Icons'
import { mentorshipAreas, mentorshipExperienceLevels } from '@/data/mentorship'
import { track } from '@/lib/analytics'
import { whatsappUrlFor } from '@/lib/links'

/**
 * Candidatura da mentoria presencial.
 * Para um produto de maior investimento, o fluxo recomendado é
 * candidatura → análise → apresentação do investimento — e não
 * pagamento direto.
 */
export function MentorshipForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [startedTracked, setStartedTracked] = useState(false)

  useEffect(() => {
    if (status === 'sent') {
      document.getElementById('mentoria-confirmacao')?.focus()
    }
  }, [status])

  function handleFirstInteraction() {
    if (startedTracked) return
    track('mentorship_application_start')
    setStartedTracked(true)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    const nextErrors: Record<string, string> = {}
    const name = String(data.get('name') ?? '').trim()
    const whatsapp = String(data.get('whatsapp') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const city = String(data.get('city') ?? '').trim()

    if (name.length < 3) nextErrors.name = 'Informe seu nome completo.'
    if (whatsapp.replace(/\D/g, '').length < 10) nextErrors.whatsapp = 'Informe um WhatsApp válido com DDD.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Informe um e-mail válido.'
    if (city.length < 2) nextErrors.city = 'Informe a sua cidade.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    try {
      const response = await fetch('/api/mentoria', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      })
      if (!response.ok) throw new Error('request_failed')

      setStatus('sent')
      track('mentorship_application_submit')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div
        id="mentoria-confirmacao"
        tabIndex={-1}
        className="rounded-card border border-linen bg-white p-7 shadow-soft sm:p-10"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-taupe">
          <Check className="h-6 w-6" />
        </span>
        <h2 className="mt-6 font-serif text-3xl text-umber-deep">Candidatura enviada com sucesso.</h2>
        <p className="mt-4 max-w-prose text-[0.95rem] leading-relaxed text-umber-soft">
          Sua candidatura foi recebida e será analisada individualmente. O retorno é enviado pelo
          WhatsApp ou e-mail informados, com as próximas etapas, a disponibilidade de datas e as
          condições de participação.
        </p>

        <p className="mt-6 inline-flex items-center gap-2 rounded-pill border border-sand bg-cream px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-taupe">
          Status: em análise
        </p>

        <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row">
          <ExternalButton
            href={whatsappUrlFor('mentorship')}
            variant="whatsapp"
            size="md"
            onClick={() => track('whatsapp_click', { origin: 'mentorship_confirmation' })}
          >
            <WhatsApp className="h-4 w-4" />
            Falar pelo WhatsApp
          </ExternalButton>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={handleFirstInteraction}
      noValidate
      className="rounded-card border border-linen bg-white p-6 shadow-soft sm:p-9"
    >
      <h2 className="font-serif text-3xl text-umber-deep">Candidatura para a mentoria</h2>
      <p className="mt-3 max-w-prose text-[0.9rem] leading-relaxed text-umber-soft">
        A candidatura é gratuita e não gera compromisso. Ela existe para que o formato, os objetivos
        e a disponibilidade sejam avaliados antes de qualquer proposta.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <TextField name="name" label="Nome completo" autoComplete="name" required error={errors.name} />
        <TextField
          name="whatsapp"
          label="WhatsApp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          error={errors.whatsapp}
          placeholder="(00) 00000-0000"
        />
        <TextField
          name="email"
          label="E-mail"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          error={errors.email}
        />
        <TextField
          name="city"
          label="Cidade"
          autoComplete="address-level2"
          required
          error={errors.city}
        />
        <SelectField
          name="experience"
          label="Tempo de experiência profissional"
          options={mentorshipExperienceLevels}
          placeholder="Selecione uma opção"
          required
        />
        <SelectField
          name="area"
          label="Área de atuação atual"
          options={mentorshipAreas}
          placeholder="Selecione uma opção"
          required
        />
        <TextAreaField
          name="challenge"
          label="Principal desafio profissional hoje"
          className="sm:col-span-2"
          placeholder="O que mais trava a sua evolução no momento?"
        />
        <TextAreaField
          name="expectation"
          label="O que espera da mentoria"
          className="sm:col-span-2"
          placeholder="Onde você gostaria de estar ao final do acompanhamento?"
        />
        <TextField
          name="preferredDate"
          label="Data de preferência"
          type="date"
          hint="Usada apenas como referência para a organização da agenda."
        />
        <SelectField
          name="format"
          label="Interesse de formato"
          options={['Presencial', 'Online', 'Tenho flexibilidade']}
          placeholder="Selecione uma opção"
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-6 rounded-xl border border-rose/40 bg-rose/5 p-4 text-[0.82rem] text-umber">
          Não foi possível enviar a candidatura agora. Tente novamente em instantes ou fale
          diretamente pelo WhatsApp.
        </p>
      )}

      <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row">
        <Button
          type="submit"
          variant="checkout"
          size="lg"
          withArrow
          disabled={status === 'sending'}
          fullWidth
          className="sm:w-auto"
        >
          {status === 'sending' ? 'Enviando...' : 'Quero participar da mentoria'}
        </Button>
        <ExternalButton
          href={whatsappUrlFor('mentorship')}
          variant="whatsapp"
          size="lg"
          onClick={() => track('whatsapp_click', { origin: 'mentorship_form' })}
          fullWidth
          className="sm:w-auto"
        >
          <WhatsApp className="h-4 w-4" />
          Prefiro conversar antes
        </ExternalButton>
      </div>

      <p className="mt-5 text-[0.75rem] leading-relaxed text-umber-soft">
        Os dados informados são utilizados exclusivamente para a análise da candidatura e para o
        contato de retorno, conforme a{' '}
        <a href="/politicas/privacidade" className="underline underline-offset-4 hover:text-umber-deep">
          Política de Privacidade
        </a>
        .
      </p>
    </form>
  )
}
