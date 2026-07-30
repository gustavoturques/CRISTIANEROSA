import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/PageHero'
import { ServiceCard } from '@/components/cards/ServiceCard'
import { Accordion } from '@/components/ui/Accordion'
import { ExternalButton, LinkButton } from '@/components/ui/Button'
import { Check, Clock, Shield, WhatsApp } from '@/components/ui/Icons'
import { Section, SectionHeading } from '@/components/ui/Section'
import { getCategoryLabel, getService, services } from '@/data/services'
import { whatsappUrlFor } from '@/lib/links'
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

interface PageProps {
  params: Promise<{ slug: string }>
}

/* Gera todas as páginas de serviço em tempo de build. */
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}

  return pageMetadata({
    title: service.name,
    description: service.shortDescription,
    path: `/procedimentos/${service.slug}`,
    image: service.image,
  })
}

export default async function ServicoPage({ params }: PageProps) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3)

  const breadcrumbs = [
    { name: 'Início', path: '/' },
    { name: 'Procedimentos', path: '/procedimentos' },
    { name: service.name, path: `/procedimentos/${service.slug}` },
  ]

  return (
    <>
      <PageHero
        eyebrow={getCategoryLabel(service.category)}
        title={service.name}
        description={service.shortDescription}
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.8rem] text-umber-soft">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-taupe" />
            {service.duration}
          </span>
          {service.requiresEvaluation && (
            <span className="inline-flex items-center gap-2 text-taupe">
              <Shield className="h-4 w-4" />
              Requer avaliação prévia
            </span>
          )}
        </div>

        <div className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row">
          <LinkButton href="/agendamento" variant="primary" size="lg" withArrow>
            Agendar avaliação
          </LinkButton>
          <ExternalButton href={whatsappUrlFor('evaluation')} variant="whatsapp" size="lg">
            <WhatsApp className="h-4 w-4" />
            Tirar uma dúvida
          </ExternalButton>
        </div>
      </PageHero>

      {/* Visão geral + imagem */}
      <Section tone="porcelain" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl text-umber-deep sm:text-4xl">Sobre o protocolo</h2>
            <div className="mt-6 space-y-4">
              {service.overview.map((paragraph, index) => (
                <p key={index} className="max-w-prose text-[0.95rem] leading-relaxed text-umber-soft">
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="mt-8 rounded-card border border-sand bg-cream/60 p-5 text-[0.9rem] leading-relaxed text-umber">
              <span className="font-medium text-umber-deep">Principal objetivo: </span>
              {service.objective}
            </p>

            <h2 className="mt-12 font-serif text-3xl text-umber-deep sm:text-4xl">
              Para quem pode ser indicado
            </h2>
            <p className="mt-3 max-w-prose text-[0.88rem] leading-relaxed text-umber-soft">
              Este protocolo não é indicado indistintamente para todas as pessoas. A adequação é
              verificada individualmente na avaliação.
            </p>
            <ul className="mt-6 space-y-3">
              {service.suitableFor.map((item) => (
                <li key={item} className="flex gap-3 text-[0.92rem] leading-relaxed text-umber-soft">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-taupe" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] rounded-tr-[5rem] border border-linen bg-cream shadow-lifted">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 480px"
                priority
                className="object-cover"
              />
            </div>

            <div className="mt-6 rounded-card border border-linen bg-white/80 p-6 shadow-soft">
              <h3 className="font-serif text-xl text-umber-deep">Principais benefícios</h3>
              <ul className="mt-4 space-y-2.5">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-[0.88rem] leading-relaxed text-umber-soft">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-champagne" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Consulta, preparo e pós */}
      <Section tone="cream" spacing="lg">
        <SectionHeading
          eyebrow="O que esperar"
          title="Como a consulta acontece, o preparo e os cuidados posteriores."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { title: 'Como funciona a consulta', items: service.consultation },
            { title: 'Preparo recomendado', items: service.preparation },
            { title: 'Cuidados posteriores', items: service.aftercare },
          ].map((block) => (
            <div key={block.title} className="rounded-card border border-linen bg-white/80 p-6 shadow-soft">
              <h3 className="font-serif text-xl text-umber-deep">{block.title}</h3>
              <ul className="mt-5 space-y-3">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.88rem] leading-relaxed text-umber-soft">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ + aviso */}
      <Section tone="porcelain" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Dúvidas" title="Perguntas sobre este protocolo" />
            <div className="mt-8 rounded-card border border-sand bg-cream/60 p-5">
              <p className="flex gap-3 text-[0.82rem] leading-relaxed text-umber-soft">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
                {service.disclaimer}
              </p>
            </div>
          </div>

          <Accordion items={service.faqs} />
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-umber py-16 sm:py-20">
        <div className="container max-w-content text-center">
          <h2 className="mx-auto max-w-2xl text-display-sm text-cream sm:text-display">
            {service.requiresEvaluation
              ? 'Este protocolo começa pela avaliação.'
              : 'Pronta para o primeiro passo?'}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[0.95rem] leading-relaxed text-cream/80">
            Agende sua avaliação e receba um plano construído a partir do seu caso.
          </p>
          <div className="mt-9 flex flex-col flex-wrap justify-center gap-3 sm:flex-row">
            <LinkButton href="/agendamento" variant="checkout" size="lg" withArrow>
              Agendar avaliação
            </LinkButton>
            <ExternalButton
              href={whatsappUrlFor('evaluation')}
              variant="secondary"
              size="lg"
              className="border-cream/25 text-cream hover:border-cream hover:bg-cream/10"
            >
              Falar pelo WhatsApp
            </ExternalButton>
          </div>
        </div>
      </section>

      {/* Relacionados */}
      <Section tone="porcelain" spacing="lg">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Outros cuidados" title="Você também pode se interessar por" />
          <Link
            href="/procedimentos"
            className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-taupe underline underline-offset-4 hover:text-umber-deep"
          >
            Ver todos os procedimentos
          </Link>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {related.map((item) => (
            <li key={item.slug}>
              <ServiceCard service={item} />
            </li>
          ))}
        </ul>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(service)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(service.faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
    </>
  )
}
