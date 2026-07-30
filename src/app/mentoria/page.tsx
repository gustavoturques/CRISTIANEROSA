import Image from 'next/image'
import type { Metadata } from 'next'
import { MentorshipForm } from '@/components/forms/MentorshipForm'
import { PageHero } from '@/components/layout/PageHero'
import { TestimonialCard } from '@/components/cards/TestimonialCard'
import { Accordion } from '@/components/ui/Accordion'
import { LinkButton } from '@/components/ui/Button'
import { Check, Clock, MapPin, Users } from '@/components/ui/Icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHeading } from '@/components/ui/Section'
import { mentorship } from '@/data/mentorship'
import { testimonials } from '@/data/testimonials'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Mentoria presencial',
  description:
    'Acompanhamento presencial individual para profissionais da estética que buscam método, segurança técnica e um padrão de atendimento mais elevado.',
  path: '/mentoria',
})

const breadcrumbs = [
  { name: 'Início', path: '/' },
  { name: 'Mentoria', path: '/mentoria' },
]

export default function MentoriaPage() {
  const mentorshipTestimonials = testimonials.filter((item) => item.type === 'mentoria')

  return (
    <>
      <PageHero
        eyebrow={mentorship.eyebrow}
        title={mentorship.headline}
        description={mentorship.subheadline}
        breadcrumbs={breadcrumbs}
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <LinkButton href="#candidatura" variant="primary" size="lg" withArrow>
              Quero participar da mentoria
            </LinkButton>

            <dl className="mt-9 grid gap-x-8 gap-y-4 border-t border-sand pt-7 sm:grid-cols-2">
              <div>
                <dt className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.14em] text-taupe">
                  <Clock className="h-3.5 w-3.5" />
                  Duração
                </dt>
                <dd className="mt-1.5 text-[0.88rem] text-umber">{mentorship.details.duration}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.14em] text-taupe">
                  <Users className="h-3.5 w-3.5" />
                  Formato
                </dt>
                <dd className="mt-1.5 text-[0.88rem] text-umber">{mentorship.details.format}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.14em] text-taupe">
                  <MapPin className="h-3.5 w-3.5" />
                  Local
                </dt>
                <dd className="mt-1.5 text-[0.88rem] text-umber">{mentorship.details.location}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-taupe">Investimento</dt>
                <dd className="mt-1.5 text-[0.88rem] text-umber">{mentorship.details.investment}</dd>
              </div>
            </dl>
          </div>

          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-card border border-linen bg-porcelain shadow-lifted">
            <Image
              src="/images/placeholder-mentoria.svg"
              alt="Encontro presencial de mentoria — imagem ilustrativa a ser substituída"
              fill
              sizes="(max-width: 1024px) 92vw, 540px"
              priority
              className="object-cover"
            />
          </div>
        </div>
      </PageHero>

      {/* Transformação */}
      <Section tone="porcelain" spacing="md">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">A principal transformação</p>
          <p className="mt-6 font-serif text-2xl leading-snug text-umber-deep sm:text-3xl">
            {mentorship.transformation}
          </p>
        </div>
      </Section>

      {/* Para quem + o que resolve */}
      <Section tone="cream" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Para quem é" title="Esta mentoria foi criada para..." />
            <ul className="mt-8 space-y-3.5">
              {mentorship.forWhom.map((item) => (
                <li key={item} className="flex gap-3 text-[0.92rem] leading-relaxed text-umber-soft">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-taupe" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading eyebrow="O que ajuda a resolver" title="Problemas endereçados" />
            <ul className="mt-8 space-y-3.5">
              {mentorship.problemsSolved.map((item) => (
                <li key={item} className="flex gap-3 text-[0.92rem] leading-relaxed text-umber-soft">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Metodologia */}
      <Section tone="porcelain" spacing="lg">
        <SectionHeading
          eyebrow="Metodologia"
          title="Como o acompanhamento acontece."
          description="Um percurso estruturado, do diagnóstico prévio ao suporte posterior."
        />

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {mentorship.methodology.map((step, index) => (
            <Reveal as="li" key={step.step} delay={index * 70}>
              <div className="h-full rounded-card border border-linen bg-white/80 p-6 shadow-soft">
                <span className="font-serif text-3xl text-taupe-soft">{step.step}</span>
                <h3 className="mt-4 font-sans text-[0.95rem] font-medium text-umber-deep">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-umber-soft">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Conteúdos, inclusos e bônus */}
      <Section tone="cream" spacing="lg">
        <SectionHeading eyebrow="O que está incluído" title="Temas, materiais e bônus" />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <div className="rounded-card border border-linen bg-white/80 p-6 shadow-soft">
            <h3 className="font-serif text-xl text-umber-deep">Temas abordados</h3>
            <ul className="mt-5 space-y-2.5">
              {mentorship.topics.map((item) => (
                <li key={item} className="flex gap-3 text-[0.88rem] leading-relaxed text-umber-soft">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-champagne" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border border-linen bg-white/80 p-6 shadow-soft">
            <h3 className="font-serif text-xl text-umber-deep">Materiais inclusos</h3>
            <ul className="mt-5 space-y-2.5">
              {mentorship.included.map((item) => (
                <li key={item} className="flex gap-3 text-[0.88rem] leading-relaxed text-umber-soft">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-champagne" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border border-linen bg-white/80 p-6 shadow-soft">
            <h3 className="font-serif text-xl text-umber-deep">Bônus</h3>
            <ul className="mt-5 space-y-2.5">
              {mentorship.bonuses.map((item) => (
                <li key={item} className="flex gap-3 text-[0.88rem] leading-relaxed text-umber-soft">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-champagne" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.78rem] leading-relaxed text-taupe">
              Formato em grupo reduzido: {mentorship.details.groupOption}.
            </p>
          </div>
        </div>
      </Section>

      {/* Depoimentos */}
      {mentorshipTestimonials.length > 0 && (
        <Section tone="porcelain" spacing="lg">
          <SectionHeading
            eyebrow="Depoimentos"
            title="Quem já participou"
            description="Relatos publicados mediante autorização."
            align="center"
          />
          <ul className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
            {mentorshipTestimonials.map((testimonial, index) => (
              <Reveal as="li" key={testimonial.id} delay={index * 70}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {/* Candidatura */}
      <section id="candidatura" className="bg-cream py-16 sm:py-24 lg:py-28">
        <div className="container max-w-content">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.5fr] lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Candidatura"
                title="O primeiro passo é uma conversa, não um pagamento."
                description="Por se tratar de um acompanhamento próximo e com vagas limitadas, a participação começa por uma candidatura analisada individualmente."
              />
              <p className="mt-7 rounded-card border border-sand bg-porcelain p-5 text-[0.85rem] leading-relaxed text-umber-soft">
                O investimento e as condições são apresentados após a análise, de acordo com o
                formato mais adequado ao seu momento profissional.
              </p>
            </div>

            <MentorshipForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <Section tone="porcelain" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <SectionHeading eyebrow="Dúvidas" title="Sobre a mentoria presencial" />
          <Accordion items={[...mentorship.faqs]} />
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema([...mentorship.faqs])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
    </>
  )
}
