import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { CheckoutButton } from '@/components/courses/CheckoutButton'
import { CourseCard } from '@/components/cards/CourseCard'
import { PageHero } from '@/components/layout/PageHero'
import { TestimonialCard } from '@/components/cards/TestimonialCard'
import { Accordion } from '@/components/ui/Accordion'
import { ExternalButton } from '@/components/ui/Button'
import { Check, Play, Shield, WhatsApp } from '@/components/ui/Icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHeading } from '@/components/ui/Section'
import { courses, getCourse, getCourseCategoryLabel } from '@/data/courses'
import { about } from '@/data/about'
import { siteConfig } from '@/data/site-config'
import { testimonials } from '@/data/testimonials'
import { whatsappCourseUrl } from '@/lib/links'
import { breadcrumbSchema, courseSchema, faqSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) return {}

  return pageMetadata({
    title: course.name,
    description: course.promise,
    path: `/cursos/${course.slug}`,
    image: course.cover,
  })
}

export default async function CursoPage({ params }: PageProps) {
  const { slug } = await params
  const course = getCourse(slug)
  if (!course) notFound()

  const related = courses.filter((item) => item.slug !== course.slug).slice(0, 3)
  const courseTestimonials = testimonials.filter((item) => item.type === 'aluno')

  const breadcrumbs = [
    { name: 'Início', path: '/' },
    { name: 'Cursos', path: '/cursos' },
    { name: course.name, path: `/cursos/${course.slug}` },
  ]

  return (
    <>
      {/* 1. Hero do curso */}
      <PageHero
        eyebrow={`${course.hero.eyebrow} — ${getCourseCategoryLabel(course.category)}`}
        title={course.hero.headline}
        description={course.hero.subheadline}
        breadcrumbs={breadcrumbs}
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <div className="flex flex-col flex-wrap gap-3 sm:flex-row sm:items-center">
              <CheckoutButton course={course} medium="course_hero" trackView />
              <ExternalButton href={whatsappCourseUrl(course.name)} variant="whatsapp" size="lg">
                <WhatsApp className="h-4 w-4" />
                Tirar dúvidas
              </ExternalButton>
            </div>

            <p className="mt-5 text-[0.8rem] leading-relaxed text-umber-soft">
              Após a confirmação do pagamento, o acesso será enviado pela Hotmart.
            </p>

            <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-sand pt-7 sm:grid-cols-2">
              <div>
                <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-taupe">Formato</dt>
                <dd className="mt-1.5 text-[0.88rem] text-umber">{course.format}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-taupe">Para quem</dt>
                <dd className="mt-1.5 text-[0.88rem] text-umber">{course.audience}</dd>
              </div>
              {course.accessDuration && (
                <div>
                  <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-taupe">Acesso</dt>
                  <dd className="mt-1.5 text-[0.88rem] text-umber">{course.accessDuration}</dd>
                </div>
              )}
              {course.certificate && (
                <div>
                  <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-taupe">
                    Certificado
                  </dt>
                  <dd className="mt-1.5 text-[0.88rem] text-umber">{course.certificate}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-card border border-linen bg-cream shadow-lifted">
            <Image
              src={course.cover}
              alt={course.coverAlt}
              fill
              sizes="(max-width: 1024px) 92vw, 540px"
              priority
              className="object-cover"
            />
          </div>
        </div>
      </PageHero>

      {/* 2. Transformação principal */}
      <Section tone="porcelain" spacing="md">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">A principal transformação</p>
          <p className="mt-6 font-serif text-2xl leading-snug text-umber-deep sm:text-3xl">
            {course.transformation}
          </p>
        </div>
      </Section>

      {/* 3 e 4. Para quem + o que vai aprender */}
      <Section tone="cream" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Para quem foi criado" title="Este conteúdo é para você se..." />
            <ul className="mt-8 space-y-3.5">
              {course.forWhom.map((item) => (
                <li key={item} className="flex gap-3 text-[0.92rem] leading-relaxed text-umber-soft">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-taupe" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading eyebrow="O que você vai aprender" title="Competências desenvolvidas" />
            <ul className="mt-8 space-y-3.5">
              {course.learnings.map((item) => (
                <li key={item} className="flex gap-3 text-[0.92rem] leading-relaxed text-umber-soft">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 5. Módulos */}
      <Section tone="porcelain" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <SectionHeading
            eyebrow="Conteúdo programático"
            title="Módulos e aulas"
            description={`${course.modules.length} ${
              course.modules.length === 1 ? 'módulo' : 'módulos'
            } · ${course.modules.reduce((total, module) => total + module.lessons.length, 0)} aulas`}
          />

          <Accordion
            items={course.modules.map((module) => ({
              question: module.title,
              answer: module.lessons.join(' · '),
            }))}
          />
        </div>
      </Section>

      {/* 6. Instrutora */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="container max-w-content">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.3fr] lg:items-center lg:gap-16">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] rounded-tr-[5rem] border border-linen bg-porcelain shadow-lifted">
              <Image
                src={siteConfig.portrait}
                alt={siteConfig.portraitAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 400px"
                loading="lazy"
                className="object-cover"
              />
            </div>

            <div>
              <SectionHeading
                eyebrow="Quem conduz"
                title={siteConfig.name}
                description={siteConfig.role}
              />
              <p className="mt-6 max-w-prose text-[0.95rem] leading-relaxed text-umber-soft">
                {about.biography[0]}
              </p>
              <ul className="mt-7 space-y-2.5">
                {about.certifications.slice(0, 3).map((item) => (
                  <li key={item} className="flex gap-3 text-[0.88rem] leading-relaxed text-umber-soft">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-champagne" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7, 8 e 9. Materiais, certificado e acesso */}
      <Section tone="porcelain" spacing="lg">
        <SectionHeading eyebrow="O que está incluído" title="Materiais e condições de acesso" />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <div className="rounded-card border border-linen bg-white/80 p-6 shadow-soft">
            <Play className="h-5 w-5 text-taupe" />
            <h3 className="mt-4 font-serif text-xl text-umber-deep">Materiais inclusos</h3>
            <ul className="mt-4 space-y-2.5">
              {course.materials.map((item) => (
                <li key={item} className="flex gap-3 text-[0.88rem] leading-relaxed text-umber-soft">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-champagne" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border border-linen bg-white/80 p-6 shadow-soft">
            <Shield className="h-5 w-5 text-taupe" />
            <h3 className="mt-4 font-serif text-xl text-umber-deep">Certificado</h3>
            <p className="mt-4 text-[0.88rem] leading-relaxed text-umber-soft">
              {course.certificate ||
                'A emissão de certificado para esta formação ainda não foi confirmada. Assim que definida, a informação aparecerá aqui.'}
            </p>
          </div>

          <div className="rounded-card border border-linen bg-white/80 p-6 shadow-soft">
            <Check className="h-5 w-5 text-taupe" />
            <h3 className="mt-4 font-serif text-xl text-umber-deep">Condições de acesso</h3>
            <ul className="mt-4 space-y-2.5">
              {course.accessConditions.map((item) => (
                <li key={item} className="flex gap-3 text-[0.88rem] leading-relaxed text-umber-soft">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 10. Depoimentos */}
      {courseTestimonials.length > 0 && (
        <Section tone="cream" spacing="lg">
          <SectionHeading
            eyebrow="Depoimentos"
            title="O que dizem os alunos"
            description="Relatos publicados mediante autorização."
            align="center"
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courseTestimonials.map((testimonial, index) => (
              <Reveal as="li" key={testimonial.id} delay={index * 70}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {/* 11. FAQ */}
      <Section tone="porcelain" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <SectionHeading eyebrow="Dúvidas" title="Perguntas sobre esta formação" />
          <Accordion items={course.faqs} />
        </div>
      </Section>

      {/* 12, 13 e 14. Oferta, garantia e CTA final */}
      <section className="bg-umber py-16 sm:py-24">
        <div className="container max-w-content">
          <div className="mx-auto max-w-2xl rounded-card border border-cream/15 bg-cream/[0.06] p-7 text-center sm:p-10">
            <p className="eyebrow text-champagne-light">A oferta</p>
            <h2 className="mt-5 text-display-sm text-cream">{course.name}</h2>

            <p className="mt-6 font-serif text-4xl text-cream">
              {course.price || <span className="text-2xl text-cream/80">Consultar oferta</span>}
            </p>
            {course.priceNote && (
              <p className="mt-3 text-[0.85rem] text-cream/80">{course.priceNote}</p>
            )}

            {course.guarantee && (
              <p className="mt-6 inline-flex items-center gap-2 rounded-pill border border-cream/20 px-4 py-2 text-[0.78rem] text-cream/80">
                <Shield className="h-4 w-4 text-champagne-light" />
                {course.guarantee}
              </p>
            )}

            <div className="mt-8">
              <CheckoutButton course={course} medium="course_offer" fullWidth />
            </div>

            <p className="mt-5 text-[0.78rem] leading-relaxed text-cream/80">
              Compra e acesso processados pela Hotmart. Após a confirmação do pagamento, o acesso
              será enviado pela plataforma para o e-mail utilizado na compra.
            </p>
          </div>
        </div>
      </section>

      {/* Relacionados */}
      {related.length > 0 && (
        <Section tone="porcelain" spacing="lg">
          <SectionHeading eyebrow="Continue estudando" title="Outras formações" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {related.map((item) => (
              <li key={item.slug}>
                <CourseCard course={item} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema(course)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(course.faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
    </>
  )
}
