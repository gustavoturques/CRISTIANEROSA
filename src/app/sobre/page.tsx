import Image from 'next/image'
import type { Metadata } from 'next'
import { PageHero } from '@/components/layout/PageHero'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { LinkButton } from '@/components/ui/Button'
import { Check, Leaf } from '@/components/ui/Icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHeading } from '@/components/ui/Section'
import { about } from '@/data/about'
import { siteConfig } from '@/data/site-config'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/schema'

export const metadata: Metadata = pageMetadata({
  title: 'Sobre Cristiane Rosa',
  description:
    'Conheça a trajetória, a formação e a filosofia de trabalho de Cristiane Rosa, especialista em estética avançada e cosmetologia.',
  path: '/sobre',
})

export default function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.headline}
        description={about.lead}
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Sobre', path: '/sobre' },
        ]}
      />

      {/* Biografia + retrato */}
      <Section tone="porcelain" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] rounded-tr-[6rem] border border-linen bg-cream shadow-lifted">
              <Image
                src={siteConfig.portrait}
                alt={siteConfig.portraitAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 520px"
                priority
                className="object-cover"
              />
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-linen pt-8">
              {about.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-serif text-2xl text-umber-deep">{stat.value}</span>
                    <span className="mt-1 block text-[0.72rem] leading-snug text-taupe">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="font-serif text-3xl text-umber-deep sm:text-4xl">Trajetória</h2>

            <div className="mt-6 space-y-5">
              {about.biography.map((paragraph, index) => (
                <p key={index} className="max-w-prose text-[0.95rem] leading-relaxed text-umber-soft">
                  {paragraph}
                </p>
              ))}
            </div>

            <figure className="mt-10 rounded-card border border-linen bg-cream/60 p-6 sm:p-8">
              <Leaf className="h-6 w-6 text-champagne" />
              <blockquote className="mt-4">
                <p className="font-serif text-xl leading-snug text-umber-deep sm:text-2xl">
                  &ldquo;{about.quote}&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-4 text-[0.7rem] uppercase tracking-[0.18em] text-taupe">
                {siteConfig.name} — {siteConfig.role}
              </figcaption>
            </figure>

            {/* Vídeo de apresentação, quando configurado */}
            {about.introVideoUrl && (
              <div className="mt-10 overflow-hidden rounded-card border border-linen bg-cream">
                <iframe
                  src={about.introVideoUrl}
                  title="Vídeo de apresentação de Cristiane Rosa"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="aspect-video w-full border-0"
                />
              </div>
            )}

            <h2 className="mt-12 font-serif text-3xl text-umber-deep sm:text-4xl">
              Formação e certificações
            </h2>
            <ul className="mt-6 space-y-3">
              {about.certifications.map((item) => (
                <li key={item} className="flex gap-3 text-[0.92rem] leading-relaxed text-umber-soft">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-taupe" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Áreas de atuação */}
      <Section tone="cream" spacing="lg">
        <SectionHeading
          eyebrow="Áreas de atuação"
          title="Um ecossistema completo de cuidado e conhecimento."
          description="O trabalho não se limita a procedimentos isolados: reúne avaliação, acompanhamento e formação profissional."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.expertise.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 70}>
              <div className="h-full rounded-card border border-linen bg-white/80 p-6 shadow-soft">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-sand text-taupe">
                  <Leaf className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-xl text-umber-deep">{item.title}</h3>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-umber-soft">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Filosofia */}
      <Section tone="porcelain" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
          <SectionHeading
            eyebrow="Filosofia de trabalho"
            title="Princípios que orientam cada atendimento."
          />

          <ul className="space-y-6">
            {about.philosophy.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 70}>
                <div className="flex gap-5 border-b border-linen pb-6">
                  <span className="font-serif text-2xl text-taupe-soft">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-sans text-[0.95rem] font-medium text-umber-deep">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-prose text-[0.9rem] leading-relaxed text-umber-soft">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <TestimonialsSection tone="cream" />

      {/* CTA final */}
      <section className="bg-umber py-16 sm:py-20">
        <div className="container max-w-content text-center">
          <h2 className="mx-auto max-w-2xl text-display-sm text-cream sm:text-display">
            Vamos começar pela sua avaliação?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[0.95rem] leading-relaxed text-cream/80">
            É no primeiro encontro que o plano mais adequado ao seu caso é construído.
          </p>
          <div className="mt-9 flex flex-col flex-wrap justify-center gap-3 sm:flex-row">
            <LinkButton href="/agendamento" variant="checkout" size="lg" withArrow>
              Agendar uma avaliação
            </LinkButton>
            <LinkButton href="/procedimentos" variant="secondary" size="lg" className="border-cream/25 text-cream hover:border-cream hover:bg-cream/10">
              Ver procedimentos
            </LinkButton>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Início', path: '/' },
              { name: 'Sobre', path: '/sobre' },
            ]),
          ),
        }}
      />
    </>
  )
}
