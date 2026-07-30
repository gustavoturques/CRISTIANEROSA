'use client'

import { useState } from 'react'
import { SelectField, TextAreaField, TextField } from '@/components/forms/FormField'
import { Button, ExternalButton } from '@/components/ui/Button'
import { Check, WhatsApp } from '@/components/ui/Icons'
import { track } from '@/lib/analytics'
import { whatsappUrlFor } from '@/lib/links'

const subjects = [
  'Dúvida sobre um procedimento',
  'Agendamento',
  'Mentoria presencial',
  'Cursos e videoaulas',
  'Parcerias e imprensa',
  'Outro assunto',
]

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    const nextErrors: Record<string, string> = {}
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    if (name.length < 3) nextErrors.name = 'Informe seu nome.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Informe um e-mail válido.'
    if (message.length < 10) nextErrors.message = 'Escreva um pouco mais sobre a sua mensagem.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    try {
      const response = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      })
      if (!response.ok) throw new Error('request_failed')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="rounded-card border border-linen bg-white p-7 shadow-soft sm:p-9">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-taupe">
          <Check className="h-6 w-6" />
        </span>
        <h2 className="mt-6 font-serif text-2xl text-umber-deep">Mensagem enviada.</h2>
        <p className="mt-3 max-w-prose text-[0.92rem] leading-relaxed text-umber-soft">
          Obrigada pelo contato. A resposta é enviada para o e-mail informado. Para assuntos urgentes,
          o WhatsApp costuma ser o caminho mais rápido.
        </p>
        <ExternalButton
          href={whatsappUrlFor('default')}
          variant="whatsapp"
          size="md"
          className="mt-7"
          onClick={() => track('whatsapp_click', { origin: 'contact_confirmation' })}
        >
          <WhatsApp className="h-4 w-4" />
          Falar pelo WhatsApp
        </ExternalButton>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-card border border-linen bg-white p-6 shadow-soft sm:p-9"
    >
      <h2 className="font-serif text-2xl text-umber-deep sm:text-3xl">Envie uma mensagem</h2>
      <p className="mt-3 max-w-prose text-[0.9rem] leading-relaxed text-umber-soft">
        Para marcar um horário, prefira o{' '}
        <a href="/agendamento" className="underline underline-offset-4 hover:text-umber-deep">
          agendamento online
        </a>{' '}
        — ele mostra a disponibilidade real.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <TextField name="name" label="Nome" autoComplete="name" required error={errors.name} />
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
          name="phone"
          label="Telefone / WhatsApp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(00) 00000-0000"
        />
        <SelectField name="subject" label="Assunto" options={subjects} placeholder="Selecione" />
        <TextAreaField
          name="message"
          label="Mensagem"
          required
          rows={5}
          error={errors.message}
          className="sm:col-span-2"
          hint="Não inclua informações de saúde sensíveis. Esses dados são tratados apenas na avaliação presencial."
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-6 rounded-xl border border-rose/40 bg-rose/5 p-4 text-[0.82rem] text-umber">
          Não foi possível enviar a mensagem agora. Tente novamente ou fale pelo WhatsApp.
        </p>
      )}

      <div className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          withArrow
          disabled={status === 'sending'}
          fullWidth
          className="sm:w-auto"
        >
          {status === 'sending' ? 'Enviando...' : 'Enviar mensagem'}
        </Button>
        <ExternalButton
          href={whatsappUrlFor('default')}
          variant="whatsapp"
          size="lg"
          fullWidth
          className="sm:w-auto"
          onClick={() => track('whatsapp_click', { origin: 'contact_form' })}
        >
          <WhatsApp className="h-4 w-4" />
          Falar pelo WhatsApp
        </ExternalButton>
      </div>

      <p className="mt-5 text-[0.75rem] leading-relaxed text-umber-soft">
        Os dados enviados são utilizados apenas para responder a este contato, conforme a{' '}
        <a href="/politicas/privacidade" className="underline underline-offset-4 hover:text-umber-deep">
          Política de Privacidade
        </a>
        .
      </p>
    </form>
  )
}
