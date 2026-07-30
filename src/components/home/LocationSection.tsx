'use client'

import { ExternalButton, LinkButton } from '@/components/ui/Button'
import { Clock, Instagram, Mail, MapPin, WhatsApp } from '@/components/ui/Icons'
import { SectionHeading } from '@/components/ui/Section'
import { siteConfig } from '@/data/site-config'
import { track } from '@/lib/analytics'
import { whatsappUrlFor } from '@/lib/links'

export function LocationSection() {
  const hasEmbed = Boolean(siteConfig.address.mapsEmbedUrl)

  return (
    <section id="localizacao" aria-label="Localização e contato" className="bg-linen py-16 sm:py-24 lg:py-28">
      <div className="container max-w-content">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Onde acontecem os atendimentos"
              title="Um espaço pensado para acolher com discrição."
              description={siteConfig.address.label}
            />

            <ul className="mt-9 space-y-5">
              <li className="flex gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-taupe" />
                <div>
                  <p className="font-sans text-[0.78rem] font-medium uppercase tracking-[0.12em] text-umber-deep">
                    Endereço
                  </p>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-umber-soft">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.district} — {siteConfig.address.city}/
                    {siteConfig.address.state}, {siteConfig.address.postalCode}
                  </p>
                </div>
              </li>

              <li className="flex gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-taupe" />
                <div>
                  <p className="font-sans text-[0.78rem] font-medium uppercase tracking-[0.12em] text-umber-deep">
                    Horários
                  </p>
                  <ul className="mt-1.5 space-y-1 text-[0.9rem] text-umber-soft">
                    {siteConfig.businessHours.map((entry) => (
                      <li key={entry.days}>
                        {entry.days}: {entry.hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>

              <li className="flex gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-taupe" />
                <div>
                  <p className="font-sans text-[0.78rem] font-medium uppercase tracking-[0.12em] text-umber-deep">
                    Contato
                  </p>
                  <p className="mt-1.5 text-[0.9rem] text-umber-soft">
                    {siteConfig.contact.email}
                    <br />
                    {siteConfig.contact.whatsappDisplay}
                  </p>
                </div>
              </li>

              <li className="flex gap-3.5">
                <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-taupe" />
                <div>
                  <p className="font-sans text-[0.78rem] font-medium uppercase tracking-[0.12em] text-umber-deep">
                    Acesso e acessibilidade
                  </p>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-umber-soft">
                    {siteConfig.address.notes.parking}
                    <br />
                    {siteConfig.address.notes.accessibility}
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-9 flex flex-col flex-wrap gap-3 sm:flex-row sm:flex-wrap">
              <ExternalButton
                href={siteConfig.address.mapsUrl}
                variant="primary"
                size="md"
                withArrow
                onClick={() => track('maps_click', { origin: 'location_section' })}
              >
                Abrir no Google Maps
              </ExternalButton>
              <LinkButton href="/agendamento" variant="secondary" size="md">
                Agendar avaliação
              </LinkButton>
              <ExternalButton
                href={whatsappUrlFor('location')}
                variant="whatsapp"
                size="md"
                onClick={() => track('whatsapp_click', { origin: 'location_section' })}
              >
                <WhatsApp className="h-4 w-4" />
                Falar pelo WhatsApp
              </ExternalButton>
            </div>
          </div>

          {/* Mapa */}
          <div className="overflow-hidden rounded-card border border-sand bg-cream shadow-soft">
            {hasEmbed ? (
              <iframe
                src={siteConfig.address.mapsEmbedUrl}
                title="Mapa do local de atendimento"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[24rem] w-full border-0 lg:h-[32rem]"
              />
            ) : (
              <div className="flex h-[24rem] flex-col items-center justify-center gap-4 p-8 text-center lg:h-[32rem]">
                <MapPin className="h-9 w-9 text-taupe" />
                <p className="max-w-xs text-[0.88rem] leading-relaxed text-umber-soft">
                  O mapa aparece aqui assim que o endereço for cadastrado. Preencha
                  <code className="mx-1 rounded bg-white px-1.5 py-0.5 text-[0.78rem] text-taupe">
                    address.mapsEmbedUrl
                  </code>
                  em <code className="text-[0.78rem] text-taupe">src/data/site-config.ts</code>.
                </p>
                <ExternalButton href={siteConfig.address.mapsUrl} variant="secondary" size="sm">
                  Abrir no Google Maps
                </ExternalButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
