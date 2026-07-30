import type { Metadata } from 'next'
import { ServiceCatalog } from '@/components/services/ServiceCatalog'
import { PageHero } from '@/components/layout/PageHero'
import { LinkButton } from '@/components/ui/Button'
import { Shield } from '@/components/ui/Icons'
import { Section, SectionHeading } from '@/components/ui/Section'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Procedimentos e protocolos',
  description:
    'Conheça os procedimentos, protocolos personalizados e cuidados oferecidos por Cristiane Rosa. Cada plano é definido após avaliação individual.',
  path: '/procedimentos',
})

const breadcrumbs = [
  { name: 'Início', path: '/' },
  { name: 'Procedimentos', path: '/procedimentos' },
]

export default function ProcedimentosPage() {
  return (
    <>
      <PageHero
        eyebrow="Procedimentos e protocolos"
        title="Cuidados definidos a partir de uma avaliação criteriosa."
        description="Nenhum protocolo é indicado sem antes compreender características, histórico e objetivos. Explore as possibilidades e comece pela avaliação."
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
          <LinkButton href="/agendamento" variant="primary" size="lg" withArrow>
            Agendar minha avaliação
          </LinkButton>
          <LinkButton href="/resultados" variant="secondary" size="lg">
            Ver resultados
          </LinkButton>
        </div>
      </PageHero>

      <ServiceCatalog />

      {/* Como funciona */}
      <Section tone="cream" spacing="lg">
        <SectionHeading
          eyebrow="Como funciona"
          title="Do primeiro contato ao acompanhamento."
          description="Um processo transparente, com etapas claras e expectativas alinhadas desde o início."
        />

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: '01',
              title: 'Agendamento',
              text: 'Você escolhe o tipo de atendimento e o horário disponível pelo site.',
            },
            {
              step: '02',
              title: 'Avaliação',
              text: 'Encontro dedicado a entender o seu caso e definir o plano mais adequado.',
            },
            {
              step: '03',
              title: 'Protocolo',
              text: 'Execução das sessões conforme as etapas e intervalos combinados.',
            },
            {
              step: '04',
              title: 'Acompanhamento',
              text: 'Reavaliações periódicas e ajustes conforme a resposta observada.',
            },
          ].map((item) => (
            <li key={item.step} className="rounded-card border border-linen bg-white/80 p-6 shadow-soft">
              <span className="font-serif text-3xl text-taupe-soft">{item.step}</span>
              <h3 className="mt-4 font-sans text-[0.95rem] font-medium text-umber-deep">
                {item.title}
              </h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-umber-soft">{item.text}</p>
            </li>
          ))}
        </ol>

        <p className="mt-10 flex max-w-3xl items-start gap-3 rounded-card border border-sand bg-porcelain p-5 text-[0.85rem] leading-relaxed text-umber-soft">
          <Shield className="mt-0.5 h-5 w-5 shrink-0 text-taupe" />
          <span>
            Alguns protocolos exigem avaliação prévia e por isso não ficam disponíveis para
            agendamento direto. Essa regra existe para garantir que a indicação seja adequada ao seu
            caso — e está sinalizada em cada procedimento.
          </span>
        </p>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
    </>
  )
}
