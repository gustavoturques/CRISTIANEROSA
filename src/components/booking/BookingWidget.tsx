'use client'

import { useEffect, useMemo, useState } from 'react'
import { SelectField, TextAreaField, TextField } from '@/components/forms/FormField'
import { Button, ExternalButton, LinkButton } from '@/components/ui/Button'
import { Calendar, Check, Clock, MapPin, Shield, WhatsApp } from '@/components/ui/Icons'
import { bookingInterests, bookingTypes, getBookingType } from '@/components/booking/bookingTypes'
import { siteConfig } from '@/data/site-config'
import { track } from '@/lib/analytics'
import { getBookingEmbedUrl, getBookingProvider, whatsappUrlFor } from '@/lib/links'
import { cn } from '@/lib/utils'

type Step = 'tipo' | 'dados' | 'confirmacao'

interface SubmittedData {
  type: string
  typeLabel: string
  date: string
  time: string
  name: string
  requiresApproval: boolean
}

const emptyErrors: Record<string, string> = {}

/**
 * Fluxo de agendamento.
 *
 * 1. O visitante escolhe o tipo de atendimento.
 * 2. Se houver Cal.com/Calendly configurado, o calendário sincronizado
 *    com o Google Calendar é exibido — ele já respeita disponibilidade
 *    real, duração, intervalos e bloqueios, evitando dupla marcação.
 * 3. Sem integração configurada, o formulário interno assume o fluxo e
 *    envia a solicitação para /api/agendamento.
 */
export function BookingWidget() {
  const [step, setStep] = useState<Step>('tipo')
  const [selectedType, setSelectedType] = useState(bookingTypes[0].id)
  const [isReturning, setIsReturning] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>(emptyErrors)
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null)

  const provider = getBookingProvider()
  const embedUrl = getBookingEmbedUrl()
  const bookingType = getBookingType(selectedType)

  /* Datas mínima e máxima aceitas, conforme a política de antecedência. */
  const { minDate, maxDate } = useMemo(() => {
    const now = new Date()
    const min = new Date(now.getTime() + siteConfig.booking.minimumNoticeHours * 3600_000)
    const max = new Date(now.getTime() + siteConfig.booking.advanceBookingDays * 86_400_000)
    return { minDate: min.toISOString().split('T')[0], maxDate: max.toISOString().split('T')[0] }
  }, [])

  useEffect(() => {
    track('booking_start', { origin: 'booking_widget' })
  }, [])

  /* Tipos visíveis: os exclusivos de retorno só aparecem quando o
     visitante informa que já foi atendido. */
  const availableTypes = bookingTypes.filter((type) => !type.returningOnly || isReturning)

  useEffect(() => {
    if (!availableTypes.some((type) => type.id === selectedType)) {
      setSelectedType(availableTypes[0]?.id ?? bookingTypes[0].id)
    }
  }, [availableTypes, selectedType])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    const nextErrors: Record<string, string> = {}
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const date = String(data.get('date') ?? '')
    const time = String(data.get('time') ?? '')

    if (name.length < 3) nextErrors.name = 'Informe seu nome completo.'
    if (phone.replace(/\D/g, '').length < 10) nextErrors.phone = 'Informe um telefone válido com DDD.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Informe um e-mail válido.'
    if (!date) nextErrors.date = 'Escolha uma data.'
    if (!time) nextErrors.time = 'Escolha um horário.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    try {
      const response = await fetch('/api/agendamento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: selectedType,
          typeLabel: bookingType?.label,
          isReturning,
          name,
          phone,
          email,
          date,
          time,
          interest: data.get('interest'),
          message: data.get('message'),
        }),
      })

      if (!response.ok) throw new Error('request_failed')

      setSubmitted({
        type: selectedType,
        typeLabel: bookingType?.label ?? '',
        date,
        time,
        name,
        requiresApproval: bookingType?.requiresApproval ?? false,
      })
      setStep('confirmacao')
      setStatus('idle')
      track('booking_complete', { booking_type: selectedType })
    } catch {
      setStatus('error')
    }
  }

  /* ------------------------- Tela de confirmação ------------------------- */
  if (step === 'confirmacao' && submitted) {
    const dateLabel = new Date(`${submitted.date}T${submitted.time}`).toLocaleString('pt-BR', {
      dateStyle: 'full',
      timeStyle: 'short',
    })

    /* Link "Adicionar à agenda" para o próprio visitante. */
    const startUtc = new Date(`${submitted.date}T${submitted.time}`)
    const endUtc = new Date(startUtc.getTime() + 60 * 60_000)
    const fmt = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      `${submitted.typeLabel} — ${siteConfig.name}`,
    )}&dates=${fmt(startUtc)}/${fmt(endUtc)}&details=${encodeURIComponent(
      'Solicitação realizada pelo site. Aguarde a confirmação.',
    )}&location=${encodeURIComponent(siteConfig.address.label)}`

    return (
      <div className="rounded-card border border-linen bg-white p-6 shadow-soft sm:p-9">
        <div className="flex items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream text-taupe">
            <Check className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-serif text-2xl text-umber-deep sm:text-3xl">
              Seu horário foi solicitado com sucesso.
            </h2>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-umber-soft">
              {submitted.name}, recebemos a sua solicitação. Você receberá a confirmação pelo contato
              informado.
            </p>
          </div>
        </div>

        {/* Estado do agendamento — comunicado por texto, não só por cor. */}
        <p className="mt-6 inline-flex items-center gap-2 rounded-pill border border-sand bg-cream px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-taupe">
          <Clock className="h-3.5 w-3.5" />
          Status: aguardando confirmação
        </p>

        <dl className="mt-7 grid gap-4 border-t border-linen pt-7 sm:grid-cols-2">
          <div>
            <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-taupe">Atendimento</dt>
            <dd className="mt-1.5 text-[0.92rem] text-umber-deep">{submitted.typeLabel}</dd>
          </div>
          <div>
            <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-taupe">Data e horário</dt>
            <dd className="mt-1.5 text-[0.92rem] text-umber-deep">{dateLabel}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-taupe">Local</dt>
            <dd className="mt-1.5 flex items-start gap-2 text-[0.92rem] text-umber-deep">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
              {siteConfig.address.label}
            </dd>
          </div>
        </dl>

        {submitted.requiresApproval && (
          <p className="mt-6 rounded-xl border border-sand bg-cream/70 p-4 text-[0.82rem] leading-relaxed text-umber-soft">
            Este tipo de atendimento passa por confirmação prévia. A disponibilidade e as condições
            serão validadas antes da confirmação definitiva.
          </p>
        )}

        <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row sm:flex-wrap">
          <ExternalButton href={calendarUrl} variant="secondary" size="sm">
            Adicionar à minha agenda
          </ExternalButton>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setSubmitted(null)
              setStep('tipo')
            }}
          >
            Solicitar outro horário
          </Button>
          <ExternalButton
            href={whatsappUrlFor('reschedule')}
            variant="whatsapp"
            size="sm"
            onClick={() => track('whatsapp_click', { origin: 'booking_confirmation' })}
          >
            Falar sobre reagendamento
          </ExternalButton>
        </div>

        <p className="mt-7 border-t border-linen pt-6 text-[0.78rem] leading-relaxed text-umber-soft">
          <span className="font-medium text-umber">Política de cancelamento: </span>
          {siteConfig.booking.cancellationPolicy}
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-card border border-linen bg-white p-6 shadow-soft sm:p-9">
      {/* ------------------------- Etapa 1: tipo ------------------------- */}
      <fieldset>
        <legend className="font-serif text-2xl text-umber-deep">Qual atendimento você procura?</legend>

        <label className="mt-5 flex w-full touch-target cursor-pointer items-start gap-3 rounded-xl border border-sand bg-cream/50 p-4">
          <input
            type="checkbox"
            checked={isReturning}
            onChange={(event) => setIsReturning(event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#9C7164]"
          />
          <span className="text-[0.85rem] leading-relaxed text-umber-soft">
            <span className="font-medium text-umber-deep">Já fui atendida por Cristiane Rosa.</span>{' '}
            Marque esta opção para liberar retornos e procedimentos já avaliados.
          </span>
        </label>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {availableTypes.map((type) => {
            const active = selectedType === type.id
            return (
              <label
                key={type.id}
                className={cn(
                  'flex touch-target cursor-pointer flex-col rounded-xl border p-4 transition-all duration-300 ease-editorial',
                  active
                    ? 'border-taupe bg-cream shadow-soft'
                    : 'border-sand bg-white hover:border-taupe/40 hover:bg-cream/40',
                )}
              >
                <span className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="booking-type"
                    value={type.id}
                    checked={active}
                    onChange={() => setSelectedType(type.id)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#9C7164]"
                  />
                  <span>
                    <span className="block font-sans text-[0.88rem] font-medium text-umber-deep">
                      {type.label}
                    </span>
                    <span className="mt-1.5 block text-[0.8rem] leading-relaxed text-umber-soft">
                      {type.description}
                    </span>
                    <span className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] text-taupe">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {type.duration}
                      </span>
                      {type.requiresApproval && (
                        <span className="inline-flex items-center gap-1.5">
                          <Shield className="h-3.5 w-3.5" />
                          Sujeito a confirmação
                        </span>
                      )}
                    </span>
                  </span>
                </span>
              </label>
            )
          })}
        </div>

        {!isReturning && (
          <p className="mt-4 text-[0.8rem] leading-relaxed text-umber-soft">
            É o seu primeiro atendimento? Comece pela{' '}
            <span className="font-medium text-umber-deep">avaliação estética</span> — é nela que o
            protocolo mais adequado ao seu caso é definido.
          </p>
        )}
      </fieldset>

      <div className="hairline my-8" />

      {/* -------------------- Etapa 2: escolha do horário -------------------- */}
      {provider !== 'fallback' ? (
        <div>
          <h3 className="font-serif text-2xl text-umber-deep">Escolha data e horário</h3>
          <p className="mt-2 text-[0.85rem] leading-relaxed text-umber-soft">
            Os horários exibidos abaixo vêm diretamente da agenda de Cristiane Rosa, já considerando
            compromissos existentes, intervalos e bloqueios.
          </p>

          <div className="mt-6 overflow-hidden rounded-xl border border-sand bg-cream/40">
            <iframe
              src={embedUrl}
              title="Calendário de agendamento"
              loading="lazy"
              className="h-[42rem] w-full border-0"
              allow="camera; microphone; fullscreen"
            />
          </div>

          <noscript>
            <p className="mt-4 text-sm text-umber-soft">
              Ative o JavaScript para visualizar o calendário ou fale pelo WhatsApp.
            </p>
          </noscript>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <h3 className="font-serif text-2xl text-umber-deep">Solicite seu horário</h3>
          <p className="mt-2 text-[0.85rem] leading-relaxed text-umber-soft">
            Informe a data e o horário de sua preferência. A disponibilidade é verificada na agenda e
            a confirmação é enviada em seguida.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <TextField
              name="date"
              label="Data preferida"
              type="date"
              required
              min={minDate}
              max={maxDate}
              error={errors.date}
              hint={`Antecedência mínima de ${siteConfig.booking.minimumNoticeHours}h.`}
            />
            <TextField
              name="time"
              label="Horário preferido"
              type="time"
              required
              error={errors.time}
              hint="Dentro dos horários de atendimento."
            />
            <TextField
              name="name"
              label="Nome completo"
              type="text"
              autoComplete="name"
              required
              error={errors.name}
              placeholder="Como podemos chamar você"
            />
            <TextField
              name="phone"
              label="Telefone / WhatsApp"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              required
              error={errors.phone}
              placeholder="(00) 00000-0000"
            />
            <TextField
              name="email"
              label="E-mail"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              error={errors.email}
              placeholder="seuemail@exemplo.com"
              className="sm:col-span-2"
            />
            <SelectField
              name="interest"
              label="Principal interesse"
              options={bookingInterests}
              placeholder="Selecione uma opção"
              className="sm:col-span-2"
            />
            <TextAreaField
              name="message"
              label="Mensagem"
              placeholder="Se quiser, conte brevemente o que motiva a sua busca."
              hint="Não inclua informações de saúde sensíveis neste campo. Esses dados são tratados apenas presencialmente, na avaliação."
              className="sm:col-span-2"
            />
          </div>

          {status === 'error' && (
            <p role="alert" className="mt-5 rounded-xl border border-rose/40 bg-rose/5 p-4 text-[0.82rem] text-umber">
              Não foi possível enviar a solicitação agora. Tente novamente em instantes ou fale
              diretamente pelo WhatsApp.
            </p>
          )}

          <div className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row">
            <Button
              type="submit"
              variant="booking"
              size="lg"
              withArrow
              disabled={status === 'sending'}
              fullWidth
              className="sm:w-auto"
            >
              {status === 'sending' ? 'Enviando...' : 'Solicitar horário'}
            </Button>
            <ExternalButton
              href={whatsappUrlFor('booking')}
              variant="whatsapp"
              size="lg"
              onClick={() => track('whatsapp_click', { origin: 'booking_form' })}
              fullWidth
              className="sm:w-auto"
            >
              <WhatsApp className="h-4 w-4" />
              Preciso de ajuda
            </ExternalButton>
          </div>

          <p className="mt-5 text-[0.75rem] leading-relaxed text-umber-soft">
            Ao enviar, você concorda com o tratamento dos dados informados para a finalidade de
            agendamento, conforme a nossa{' '}
            <a href="/politicas/privacidade" className="underline underline-offset-4 hover:text-umber-deep">
              Política de Privacidade
            </a>
            .
          </p>
        </form>
      )}

      <div className="hairline my-8" />

      {/* ----------------------- Regras e políticas ----------------------- */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="flex items-center gap-2 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-umber-deep">
            <Calendar className="h-4 w-4 text-taupe" />
            Horários de atendimento
          </h3>
          <ul className="mt-3 space-y-1.5 text-[0.82rem] text-umber-soft">
            {siteConfig.businessHours.map((entry) => (
              <li key={entry.days} className="flex justify-between gap-4">
                <span>{entry.days}</span>
                <span className="text-taupe">{entry.hours}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="flex items-center gap-2 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-umber-deep">
            <Shield className="h-4 w-4 text-taupe" />
            Cancelamento e reagendamento
          </h3>
          <p className="mt-3 text-[0.82rem] leading-relaxed text-umber-soft">
            {siteConfig.booking.cancellationPolicy}
          </p>
          <LinkButton href="/politicas/cancelamento" variant="text" className="mt-3 text-[0.82rem]">
            Ler a política completa
          </LinkButton>
        </div>
      </div>
    </div>
  )
}
