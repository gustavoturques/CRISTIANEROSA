import Link from 'next/link'
import { Logo } from '@/components/layout/Logo'
import { CookiePreferencesButton } from '@/components/layout/CookieConsent'
import { Instagram, Mail, MapPin, WhatsApp } from '@/components/ui/Icons'
import { courses } from '@/data/courses'
import { services } from '@/data/services'
import { legalNav, mainNav, siteConfig } from '@/data/site-config'
import { whatsappUrlFor } from '@/lib/links'

export function Footer() {
  const featuredServices = services.slice(0, 5)
  const featuredCourses = courses.slice(0, 4)

  return (
    <footer className="bg-umber text-cream/75">
      <div className="container max-w-content py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Marca */}
          <div>
            <Logo inverted static />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/80">
              {siteConfig.role}. {siteConfig.tagline}
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={whatsappUrlFor('default')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar pelo WhatsApp"
                className="grid h-11 w-11 touch-target place-items-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-champagne hover:text-champagne-light"
              >
                <WhatsApp className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil no Instagram"
                className="grid h-11 w-11 touch-target place-items-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-champagne hover:text-champagne-light"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir localização no Google Maps"
                className="grid h-11 w-11 touch-target place-items-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-champagne hover:text-champagne-light"
              >
                <MapPin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navegação */}
          <nav aria-label="Navegação do rodapé">
            <h2 className="eyebrow text-champagne-light">Navegação</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/duvidas" className="transition-colors hover:text-cream">
                  Dúvidas frequentes
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.hotmart.studentAreaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cream"
                >
                  Área do aluno
                </a>
              </li>
            </ul>
          </nav>

          {/* Serviços e cursos */}
          <div className="space-y-8">
            <div>
              <h2 className="eyebrow text-champagne-light">Procedimentos</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {featuredServices.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/procedimentos/${service.slug}`}
                      className="transition-colors hover:text-cream"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="eyebrow text-champagne-light">Cursos</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {featuredCourses.map((course) => (
                  <li key={course.slug}>
                    <Link href={`/cursos/${course.slug}`} className="transition-colors hover:text-cream">
                      {course.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/mentoria" className="transition-colors hover:text-cream">
                    Mentoria presencial
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contato */}
          <div>
            <h2 className="eyebrow text-champagne-light">Contato</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <WhatsApp className="mt-0.5 h-4 w-4 shrink-0 text-champagne-light" />
                <a
                  href={whatsappUrlFor('default')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cream"
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne-light" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne-light" />
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.district} — {siteConfig.address.city}/{siteConfig.address.state}
                </span>
              </li>
            </ul>

            <h2 className="eyebrow mt-8 text-champagne-light">Atendimento</h2>
            <ul className="mt-5 space-y-2 text-sm">
              {siteConfig.businessHours.map((entry) => (
                <li key={entry.days} className="flex justify-between gap-4">
                  <span>{entry.days}</span>
                  <span className="text-cream/80">{entry.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 h-px w-full bg-cream/12" />

        <div className="mt-8 flex flex-col gap-6 text-xs text-cream/80 lg:flex-row lg:items-center lg:justify-between">
          <p>{siteConfig.legal.copyright}</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <CookiePreferencesButton />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
