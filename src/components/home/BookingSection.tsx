import { BookingWidget } from '@/components/booking/BookingWidget'
import { ExternalButton } from '@/components/ui/Button'
import { Clock, MapPin, Phone, WhatsApp } from '@/components/ui/Icons'
import { SectionHeading } from '@/components/ui/Section'
import { siteConfig } from '@/data/site-config'
import { whatsappUrlFor } from '@/lib/links'

export function BookingSection() {
  return (
    <section id="agendamento" aria-label="Agendamento" className="bg-cream py-16 sm:py-24 lg:py-28">
      <div className="container max-w-content">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.6fr] lg:gap-14">
          {/* Coluna institucional */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Agende sua avaliação"
              title="O primeiro passo é entender o seu caso."
              description="Escolha o tipo de atendimento e o melhor horário. A confirmação é enviada pelos contatos informados."
            />

            <ul className="mt-9 space-y-4 text-[0.88rem]">
              <li className="flex gap-3">
                <WhatsApp className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
                <a
                  href={whatsappUrlFor('evaluation')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-umber transition-colors hover:text-umber-deep"
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
                <span className="text-umber">{siteConfig.contact.email}</span>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
                <span className="text-umber">{siteConfig.address.label}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
                <span className="text-umber">
                  {siteConfig.businessHours[0].days}, {siteConfig.businessHours[0].hours}
                </span>
              </li>
            </ul>

            <ExternalButton
              href={whatsappUrlFor('evaluation')}
              variant="whatsapp"
              size="md"
              className="mt-8"
            >
              <WhatsApp className="h-4 w-4" />
              Tirar uma dúvida antes
            </ExternalButton>
          </div>

          <BookingWidget />
        </div>
      </div>
    </section>
  )
}
