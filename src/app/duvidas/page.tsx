import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/PageHero'
import { Accordion } from '@/components/ui/Accordion'
import { ExternalButton, LinkButton } from '@/components/ui/Button'
import { WhatsApp } from '@/components/ui/Icons'
import { Section } from '@/components/ui/Section'
import { faqs, type Faq } from '@/data/faqs'
import { whatsappUrlFor } from '@/lib/links'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Dúvidas frequentes',
  description:
    'Respostas sobre avaliação estética, agendamento, mentoria presencial, cursos online e acesso às videoaulas.',
  path: '/duvidas',
})

const breadcrumbs = [
  { name: 'Início', path: '/' },
  { name: 'Dúvidas frequentes', path: '/duvidas' },
]

const groups: { id: Faq['group']; label: string; description: string }[] = [
  {
    id: 'atendimento',
    label: 'Atendimento',
    description: 'Como funciona a avaliação e a definição dos protocolos.',
  },
  {
    id: 'agendamento',
    label: 'Agendamento',
    description: 'Marcação, cancelamento e reagendamento de horários.',
  },
  {
    id: 'mentoria',
    label: 'Mentoria presencial',
    description: 'Formato, candidatura e condições de participação.',
  },
  {
    id: 'cursos',
    label: 'Cursos e videoaulas',
    description: 'Compra, acesso, prazos e certificados.',
  },
  { id: 'geral', label: 'Geral', description: 'Contato e suporte.' },
]

export default function DuvidasPage() {
  return (
    <>
      <PageHero
        eyebrow="Dúvidas frequentes"
        title="Tudo o que você precisa saber antes de começar."
        description="Se a sua pergunta não estiver aqui, o WhatsApp está disponível para o suporte."
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
          <LinkButton href="/agendamento" variant="primary" size="lg" withArrow>
            Agendar avaliação
          </LinkButton>
          <ExternalButton href={whatsappUrlFor('default')} variant="whatsapp" size="lg">
            <WhatsApp className="h-4 w-4" />
            Falar pelo WhatsApp
          </ExternalButton>
        </div>
      </PageHero>

      <Section tone="porcelain" spacing="lg">
        <div className="space-y-14">
          {groups.map((group) => {
            const items = faqs.filter((faq) => faq.group === group.id)
            if (items.length === 0) return null

            return (
              <div key={group.id} className="grid gap-8 lg:grid-cols-[0.7fr_1.5fr] lg:gap-16">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <h2 className="font-serif text-2xl text-umber-deep sm:text-3xl">{group.label}</h2>
                  <p className="mt-3 max-w-xs text-[0.88rem] leading-relaxed text-umber-soft">
                    {group.description}
                  </p>
                </div>
                <Accordion
                  items={items.map(({ question, answer }) => ({ question, answer }))}
                  defaultOpen={-1}
                />
              </div>
            )
          })}
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
    </>
  )
}
