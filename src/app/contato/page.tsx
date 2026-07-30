import type { Metadata } from 'next'
import { ContactForm } from '@/components/forms/ContactForm'
import { LocationSection } from '@/components/home/LocationSection'
import { PageHero } from '@/components/layout/PageHero'
import { ExternalButton, LinkButton } from '@/components/ui/Button'
import { Clock, Instagram, Mail, WhatsApp } from '@/components/ui/Icons'
import { siteConfig } from '@/data/site-config'
import { whatsappUrlFor } from '@/lib/links'
import { breadcrumbSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Contato e localização',
  description:
    'Fale com Cristiane Rosa pelo WhatsApp, e-mail ou Instagram, e encontre o endereço e os horários do espaço de atendimento.',
  path: '/contato',
})

const breadcrumbs = [
  { name: 'Início', path: '/' },
  { name: 'Contato', path: '/contato' },
]

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contato e localização"
        title="Estamos por perto para o que você precisar."
        description="Use o WhatsApp para dúvidas rápidas, o formulário para assuntos mais detalhados e o agendamento online para marcar um horário."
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

      <section className="bg-porcelain py-14 sm:py-20">
        <div className="container max-w-content">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.5fr] lg:gap-14">
            <div>
              <h2 className="font-serif text-2xl text-umber-deep">Canais diretos</h2>

              <ul className="mt-6 space-y-3">
                <li>
                  <a
                    href={whatsappUrlFor('default')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex touch-target items-center gap-4 rounded-xl2 border border-linen bg-white/80 p-4 shadow-soft transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:border-taupe/25 hover:shadow-lifted"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-sand text-taupe">
                      <WhatsApp className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-taupe">
                        WhatsApp
                      </span>
                      <span className="mt-1 block text-[0.9rem] text-umber-deep">
                        {siteConfig.contact.whatsappDisplay}
                      </span>
                    </span>
                  </a>
                </li>

                <li>
                  <div className="flex items-center gap-4 rounded-xl2 border border-linen bg-white/80 p-4 shadow-soft">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-sand text-taupe">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-taupe">
                        E-mail
                      </span>
                      <span className="mt-1 block text-[0.9rem] text-umber-deep">
                        {siteConfig.contact.email}
                      </span>
                    </span>
                  </div>
                </li>

                <li>
                  <a
                    href={siteConfig.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex touch-target items-center gap-4 rounded-xl2 border border-linen bg-white/80 p-4 shadow-soft transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:border-taupe/25 hover:shadow-lifted"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-sand text-taupe">
                      <Instagram className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-taupe">
                        Instagram
                      </span>
                      <span className="mt-1 block text-[0.9rem] text-umber-deep">
                        {siteConfig.contact.instagramHandle}
                      </span>
                    </span>
                  </a>
                </li>
              </ul>

              <div className="mt-8 rounded-card border border-sand bg-cream/60 p-5">
                <h3 className="flex items-center gap-2 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-umber-deep">
                  <Clock className="h-4 w-4 text-taupe" />
                  Horários de atendimento
                </h3>
                <ul className="mt-4 space-y-1.5 text-[0.85rem] text-umber-soft">
                  {siteConfig.businessHours.map((entry) => (
                    <li key={entry.days} className="flex justify-between gap-4">
                      <span>{entry.days}</span>
                      <span className="text-taupe">{entry.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <LocationSection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
    </>
  )
}
