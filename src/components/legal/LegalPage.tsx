import Link from 'next/link'
import { PageHero } from '@/components/layout/PageHero'
import { legalNav, siteConfig } from '@/data/site-config'

export interface LegalSection {
  title: string
  paragraphs?: string[]
  list?: string[]
}

interface LegalPageProps {
  title: string
  eyebrow: string
  intro: string
  sections: LegalSection[]
  path: string
  updatedAt: string
}

/**
 * Estrutura comum das páginas de políticas.
 * O conteúdo é um modelo de partida: revise com apoio jurídico antes de
 * publicar e substitua os trechos entre colchetes.
 */
export function LegalPage({ title, eyebrow, intro, sections, path, updatedAt }: LegalPageProps) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={intro}
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: title, path },
        ]}
      />

      <section className="bg-porcelain py-14 sm:py-20">
        <div className="container max-w-content">
          <div className="grid gap-10 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
            {/* Índice das políticas */}
            <nav aria-label="Outras políticas" className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="eyebrow">Políticas e termos</h2>
              <ul className="mt-5 space-y-2.5 text-[0.88rem]">
                {legalNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={item.href === path ? 'page' : undefined}
                      className={
                        item.href === path
                          ? 'text-umber-deep underline underline-offset-4'
                          : 'text-umber-soft transition-colors hover:text-umber-deep'
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-[0.78rem] leading-relaxed text-taupe">
                Última atualização: {updatedAt}
              </p>
            </nav>

            <div className="max-w-prose">
              <div className="rounded-card border border-sand bg-cream/60 p-5 text-[0.82rem] leading-relaxed text-umber-soft">
                Este documento é um modelo de partida e deve ser revisado por profissional jurídico
                antes da publicação definitiva. Trechos entre colchetes precisam ser substituídos
                pelas informações reais.
              </div>

              <div className="mt-10 space-y-10">
                {sections.map((section) => (
                  <div key={section.title}>
                    <h2 className="font-serif text-2xl text-umber-deep">{section.title}</h2>

                    {section.paragraphs?.map((paragraph, index) => (
                      <p
                        key={index}
                        className="mt-4 text-[0.92rem] leading-relaxed text-umber-soft"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {section.list && (
                      <ul className="mt-4 space-y-2.5">
                        {section.list.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-[0.92rem] leading-relaxed text-umber-soft"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-champagne"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-12 border-t border-linen pt-8 text-[0.88rem] leading-relaxed text-umber-soft">
                <p className="font-medium text-umber-deep">Contato para assuntos deste documento</p>
                <p className="mt-2">
                  {siteConfig.legal.companyName} — {siteConfig.contact.email}
                  <br />
                  {siteConfig.contact.whatsappDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
