import type { Metadata } from 'next'
import { BookingWidget } from '@/components/booking/BookingWidget'
import { PageHero } from '@/components/layout/PageHero'
import { Accordion } from '@/components/ui/Accordion'
import { ExternalButton } from '@/components/ui/Button'
import { Check, Clock, MapPin, Shield, WhatsApp } from '@/components/ui/Icons'
import { Section, SectionHeading } from '@/components/ui/Section'
import { appointmentStates } from '@/components/booking/bookingTypes'
import { getFaqsByGroup } from '@/data/faqs'
import { siteConfig } from '@/data/site-config'
import { whatsappUrlFor } from '@/lib/links'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Agendamento de avaliação',
  description:
    'Escolha o tipo de atendimento, a data e o horário para a sua avaliação estética com Cristiane Rosa.',
  path: '/agendamento',
})

const breadcrumbs = [
  { name: 'Início', path: '/' },
  { name: 'Agendamento', path: '/agendamento' },
]

export default function AgendamentoPage() {
  const bookingFaqs = getFaqsByGroup('agendamento')

  return (
    <>
      <PageHero
        eyebrow="Agendamento"
        title="Escolha o melhor horário para começar."
        description="O agendamento online mostra a disponibilidade real e confirma a sua solicitação sem espera. O WhatsApp segue disponível para dúvidas."
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-porcelain py-14 sm:py-20">
        <div className="container max-w-content">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.7fr] lg:gap-14">
            {/* Coluna de apoio */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="font-serif text-2xl text-umber-deep">Antes de agendar</h2>

              <ul className="mt-6 space-y-4 text-[0.88rem] leading-relaxed text-umber-soft">
                <li className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-taupe" />
                  Primeiro atendimento? Comece pela avaliação estética.
                </li>
                <li className="flex gap-3">
                  <Shield className="mt-1 h-4 w-4 shrink-0 text-taupe" />
                  Alguns procedimentos só ficam disponíveis após a avaliação.
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-taupe" />
                  Antecedência mínima de {siteConfig.booking.minimumNoticeHours} horas.
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-taupe" />
                  {siteConfig.address.label}
                </li>
              </ul>

              <div className="mt-8 rounded-card border border-sand bg-cream/60 p-5">
                <h3 className="font-sans text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-umber-deep">
                  Estados de um agendamento
                </h3>
                <ul className="mt-4 space-y-2 text-[0.82rem] text-umber-soft">
                  {appointmentStates.map((state) => (
                    <li key={state.id} className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-taupe" />
                      {state.label}
                    </li>
                  ))}
                </ul>
              </div>

              <ExternalButton
                href={whatsappUrlFor('booking')}
                variant="whatsapp"
                size="md"
                className="mt-8"
              >
                <WhatsApp className="h-4 w-4" />
                Preciso de ajuda
              </ExternalButton>
            </div>

            <BookingWidget />
          </div>
        </div>
      </section>

      <Section tone="cream" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <SectionHeading eyebrow="Dúvidas" title="Sobre o agendamento" />
          <Accordion items={bookingFaqs.map(({ question, answer }) => ({ question, answer }))} />
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(bookingFaqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
    </>
  )
}
