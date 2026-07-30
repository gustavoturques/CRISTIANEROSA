import Image from 'next/image'
import { LinkButton } from '@/components/ui/Button'
import { Check } from '@/components/ui/Icons'
import { SectionHeading } from '@/components/ui/Section'
import { about } from '@/data/about'
import { siteConfig } from '@/data/site-config'

/**
 * Bloco institucional alternado (imagem + texto), inspirado na
 * composição editorial da referência de desktop.
 */
export function AboutPreview() {
  return (
    <section id="sobre" aria-label="Sobre Cristiane Rosa" className="relative overflow-hidden bg-cream">
      <div className="grid lg:grid-cols-2">
        {/* Imagem */}
        <div className="relative min-h-[22rem] lg:min-h-[40rem]">
          <Image
            src={siteConfig.portrait}
            alt={siteConfig.portraitAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            loading="lazy"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 hidden w-16 bg-cream lg:block"
            style={{ borderTopLeftRadius: '50% 100%', borderBottomLeftRadius: '50% 100%' }}
          />
        </div>

        {/* Texto */}
        <div className="flex items-center px-5 py-16 sm:px-8 lg:py-24 lg:pl-4 lg:pr-16">
          <div className="max-w-xl">
            <SectionHeading eyebrow={about.eyebrow} title={about.headline} description={about.lead} />

            <ul className="mt-9 space-y-3.5">
              {about.philosophy.map((item) => (
                <li key={item.title} className="flex gap-3.5">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-taupe/30 text-taupe">
                    <Check className="h-3 w-3" />
                  </span>
                  <div>
                    <p className="font-sans text-[0.88rem] font-medium text-umber-deep">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[0.85rem] leading-relaxed text-umber-soft">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <figure className="mt-10 border-l-2 border-champagne/50 pl-5">
              <blockquote>
                <p className="font-serif text-xl leading-snug text-umber-deep sm:text-2xl">
                  &ldquo;{about.quote}&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-3 text-[0.7rem] uppercase tracking-[0.18em] text-taupe">
                {siteConfig.name}
              </figcaption>
            </figure>

            <div className="mt-10 flex flex-col flex-wrap gap-3 sm:flex-row">
              <LinkButton href="/agendamento" variant="primary" withArrow fullWidth className="sm:w-auto">
                Agendar uma avaliação
              </LinkButton>
              <LinkButton href="/sobre" variant="text" className="sm:self-center sm:px-4">
                Conhecer a trajetória completa
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
