import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/PageHero'
import { TestimonialCard } from '@/components/cards/TestimonialCard'
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider'
import { ExternalButton, LinkButton } from '@/components/ui/Button'
import { Instagram, Shield } from '@/components/ui/Icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHeading } from '@/components/ui/Section'
import { resultCases, resultsDisclaimer, testimonials } from '@/data/testimonials'
import { siteConfig } from '@/data/site-config'
import { breadcrumbSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Resultados',
  description:
    'Registros de antes e depois, depoimentos e avaliações de quem foi atendida por Cristiane Rosa. Resultados variam entre pessoas.',
  path: '/resultados',
})

const breadcrumbs = [
  { name: 'Início', path: '/' },
  { name: 'Resultados', path: '/resultados' },
]

export default function ResultadosPage() {
  return (
    <>
      <PageHero
        eyebrow="Resultados reais"
        title="Resultados construídos com avaliação, estratégia e acompanhamento."
        description={resultsDisclaimer}
        breadcrumbs={breadcrumbs}
      >
        <LinkButton href="/agendamento" variant="primary" size="lg" withArrow>
          Agendar minha avaliação
        </LinkButton>
      </PageHero>

      {/* Antes e depois */}
      <Section tone="porcelain" spacing="lg">
        <SectionHeading
          eyebrow="Antes e depois"
          title="Compare os registros."
          description="Arraste o controle de cada imagem — ou use as setas do teclado — para comparar."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {resultCases.map((item, index) => (
            <Reveal as="li" key={item.id} delay={(index % 3) * 70}>
              <BeforeAfterSlider item={item} priority={index < 3} />
            </Reveal>
          ))}
        </ul>

        <div className="mt-12 flex max-w-3xl gap-4 rounded-card border border-sand bg-cream/60 p-6">
          <Shield className="h-5 w-5 shrink-0 text-taupe" />
          <div className="space-y-2 text-[0.85rem] leading-relaxed text-umber-soft">
            <p>
              Todas as imagens são publicadas mediante autorização expressa das pessoas retratadas e
              mantêm enquadramento e iluminação comparáveis, sem edição que altere o resultado.
            </p>
            <p>
              Os registros representam experiências individuais. Resultados variam conforme
              características, histórico, constância no acompanhamento e cuidados domiciliares.
            </p>
          </div>
        </div>
      </Section>

      {/* Depoimentos */}
      <Section tone="cream" spacing="lg">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Avaliações de quem foi atendida e de quem estudou."
          align="center"
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <Reveal as="li" key={testimonial.id} delay={index * 70}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Instagram + CTA */}
      <section className="bg-umber py-16 sm:py-24">
        <div className="container max-w-content text-center">
          <p className="eyebrow text-champagne-light">Acompanhe o dia a dia</p>
          <h2 className="mx-auto mt-5 max-w-2xl text-display-sm text-cream sm:text-display">
            Conteúdos, bastidores e resultados no Instagram.
          </h2>
          <div className="mt-9 flex flex-col flex-wrap justify-center gap-3 sm:flex-row">
            <ExternalButton href={siteConfig.contact.instagram} variant="checkout" size="lg">
              <Instagram className="h-4 w-4" />
              Seguir no Instagram
            </ExternalButton>
            <LinkButton
              href="/agendamento"
              variant="secondary"
              size="lg"
              className="border-cream/25 text-cream hover:border-cream hover:bg-cream/10"
            >
              Agendar avaliação
            </LinkButton>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
    </>
  )
}
