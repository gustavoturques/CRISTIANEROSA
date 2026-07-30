import Image from 'next/image'
import { LinkButton } from '@/components/ui/Button'
import { Instagram, MapPin, WhatsApp } from '@/components/ui/Icons'
import { siteConfig } from '@/data/site-config'
import { whatsappUrlFor } from '@/lib/links'

/**
 * Hero editorial.
 * Desktop: texto à esquerda, retrato à direita com recorte curvo orgânico.
 * Mobile: retrato grande no topo, hierarquia direta e CTAs de largura total.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-porcelain" aria-label="Apresentação">
      {/* Formas orgânicas de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-cream/70 blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-64 h-[26rem] w-[26rem] rounded-full bg-blush/35"
      />

      <div className="container relative max-w-content">
        {/* A coluna de texto recebe um pouco mais de espaço para que os
            dois CTAs caibam lado a lado no desktop. */}
        <div className="grid items-center gap-10 pb-10 pt-8 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-24 lg:pt-16">
          {/* ---------------------------- Texto ---------------------------- */}
          <div className="order-2 lg:order-1">
            <p className="eyebrow animate-fade-up">
              <span className="mr-3 inline-block h-px w-8 align-middle bg-taupe/60" />
              Estética avançada e cosmetologia
            </p>

            <h1
              className="mt-6 animate-fade-up text-display-sm sm:text-display lg:text-display-lg"
              style={{ animationDelay: '80ms' }}
            >
              Cuidado estratégico para{' '}
              <em className="font-normal not-italic text-taupe">valorizar sua beleza</em> com
              naturalidade.
            </h1>

            <p
              className="lead mt-7 max-w-xl animate-fade-up"
              style={{ animationDelay: '160ms' }}
            >
              Protocolos personalizados, avaliação profissional e acompanhamento individual para
              resultados alinhados às necessidades de cada paciente.
            </p>

            <div
              className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: '240ms' }}
            >
              <LinkButton href="/agendamento" variant="primary" size="lg" withArrow fullWidth className="sm:w-auto">
                Agendar minha avaliação
              </LinkButton>
              <LinkButton href="/procedimentos" variant="secondary" size="lg" fullWidth className="sm:w-auto">
                Conhecer procedimentos
              </LinkButton>
            </div>

            {/* Acesso rápido às redes — destaque no mobile */}
            <div
              className="mt-8 flex animate-fade-up items-center gap-3 lg:hidden"
              style={{ animationDelay: '300ms' }}
            >
              <a
                href={whatsappUrlFor('default')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar pelo WhatsApp"
                className="grid h-12 w-12 touch-target place-items-center rounded-full border border-sand bg-white text-taupe shadow-soft transition-colors hover:border-taupe hover:text-umber"
              >
                <WhatsApp className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil no Instagram"
                className="grid h-12 w-12 touch-target place-items-center rounded-full border border-sand bg-white text-taupe shadow-soft transition-colors hover:border-taupe hover:text-umber"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir localização no Google Maps"
                className="grid h-12 w-12 touch-target place-items-center rounded-full border border-sand bg-white text-taupe shadow-soft transition-colors hover:border-taupe hover:text-umber"
              >
                <MapPin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* --------------------------- Retrato --------------------------- */}
          <div className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3rem] rounded-tr-[8rem] border border-linen bg-cream shadow-lifted lg:aspect-[5/6]">
                <Image
                  src={siteConfig.portrait}
                  alt={siteConfig.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 620px"
                  priority
                  className="object-cover"
                />
              </div>

              {/* Selo tipográfico sobreposto */}
              <div className="absolute -bottom-5 left-4 hidden rounded-card border border-linen bg-porcelain/95 px-6 py-5 shadow-soft backdrop-blur-sm sm:block lg:-left-8">
                <p className="font-serif text-lg text-umber-deep">{siteConfig.name}</p>
                <p className="mt-1 text-[0.68rem] uppercase tracking-[0.2em] text-taupe">
                  Especialista em Estética Avançada
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* --------------------- Indicadores de confiança --------------------- */}
        <ul className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-linen py-8 lg:grid-cols-4 lg:py-10">
          {siteConfig.trustIndicators.map((item) => (
            <li key={item.title} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne"
              />
              <div>
                <p className="font-sans text-[0.82rem] font-medium text-umber-deep">{item.title}</p>
                <p className="mt-1 text-[0.78rem] leading-relaxed text-umber-soft">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
