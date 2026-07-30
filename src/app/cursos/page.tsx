import type { Metadata } from 'next'
import { CourseCatalog } from '@/components/courses/CourseCatalog'
import { PageHero } from '@/components/layout/PageHero'
import { ExternalButton, LinkButton } from '@/components/ui/Button'
import { Play, Shield } from '@/components/ui/Icons'
import { Section, SectionHeading } from '@/components/ui/Section'
import { siteConfig } from '@/data/site-config'
import { getFaqsByGroup } from '@/data/faqs'
import { Accordion } from '@/components/ui/Accordion'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Cursos e videoaulas',
  description:
    'Formações online e videoaulas gravadas para profissionais da estética. Acesso liberado pela Hotmart após a confirmação do pagamento.',
  path: '/cursos',
})

const breadcrumbs = [
  { name: 'Início', path: '/' },
  { name: 'Cursos', path: '/cursos' },
]

export default function CursosPage() {
  const courseFaqs = getFaqsByGroup('cursos')

  return (
    <>
      <PageHero
        eyebrow="Cursos e videoaulas"
        title="Conhecimento aplicado para profissionais da estética."
        description="Formações gravadas, aulas avulsas e mentorias em vídeo. O conteúdo é hospedado e entregue pela Hotmart — este site apresenta as formações e leva você ao checkout oficial."
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
          <LinkButton href="/mentoria" variant="primary" size="lg" withArrow>
            Conhecer a mentoria presencial
          </LinkButton>
          <ExternalButton href={siteConfig.hotmart.studentAreaUrl} variant="secondary" size="lg">
            Área do aluno
          </ExternalButton>
        </div>
      </PageHero>

      <CourseCatalog />

      {/* Como funciona o acesso */}
      <Section tone="cream" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
          <SectionHeading
            eyebrow="Como funciona o acesso"
            title="Compra pela Hotmart, acesso na Hotmart."
            description="Este site não hospeda as aulas nem processa pagamentos. Isso garante uma entrega segura e um ambiente de estudo já consolidado."
          />

          <ol className="space-y-5">
            {[
              {
                step: '01',
                title: 'Escolha a formação',
                text: 'Explore o catálogo e abra a página da formação que faz sentido para o seu momento.',
              },
              {
                step: '02',
                title: 'Clique em “Quero acessar”',
                text: 'Você é levado ao checkout oficial da Hotmart, em uma nova aba.',
              },
              {
                step: '03',
                title: 'Finalize a compra',
                text: 'O pagamento é processado com segurança pela própria Hotmart.',
              },
              {
                step: '04',
                title: 'Receba o acesso',
                text: 'Após a confirmação do pagamento, o acesso é enviado pela Hotmart para o e-mail cadastrado na compra.',
              },
            ].map((item) => (
              <li key={item.step} className="flex gap-5 border-b border-linen pb-5">
                <span className="font-serif text-2xl text-taupe-soft">{item.step}</span>
                <div>
                  <h3 className="font-sans text-[0.95rem] font-medium text-umber-deep">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-prose text-[0.9rem] leading-relaxed text-umber-soft">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          <div className="flex gap-4 rounded-card border border-sand bg-porcelain p-6">
            <Play className="h-5 w-5 shrink-0 text-taupe" />
            <p className="text-[0.88rem] leading-relaxed text-umber-soft">
              As aulas são assistidas diretamente na área de alunos da Hotmart, no computador ou no
              aplicativo.
            </p>
          </div>
          <div className="flex gap-4 rounded-card border border-sand bg-porcelain p-6">
            <Shield className="h-5 w-5 shrink-0 text-taupe" />
            <p className="text-[0.88rem] leading-relaxed text-umber-soft">
              Condições de acesso, certificado e garantia são as informadas na página de checkout no
              momento da compra.
            </p>
          </div>
        </div>
      </Section>

      {/* FAQ dos cursos */}
      <Section tone="porcelain" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <SectionHeading eyebrow="Dúvidas" title="Sobre os cursos e o acesso" />
          <Accordion items={courseFaqs.map(({ question, answer }) => ({ question, answer }))} />
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(courseFaqs)) }}
      />
    </>
  )
}
