import Link from 'next/link'
import { Reveal } from '@/components/ui/Reveal'
import { ArrowRight, iconMap, type IconName } from '@/components/ui/Icons'
import { Section, SectionHeading } from '@/components/ui/Section'
import { siteConfig } from '@/data/site-config'
import { whatsappUrlFor } from '@/lib/links'

interface QuickLink {
  title: string
  description: string
  href: string
  icon: IconName
  external?: boolean
}

const quickLinks: QuickLink[] = [
  {
    title: 'Agendamento',
    description: 'Escolha um horário disponível para sua avaliação.',
    href: '/agendamento',
    icon: 'calendar',
  },
  {
    title: 'Procedimentos',
    description: 'Conheça os protocolos e cuidados oferecidos.',
    href: '/procedimentos',
    icon: 'sparkle',
  },
  {
    title: 'Cursos e videoaulas',
    description: 'Acesse formações para profissionais da estética.',
    href: '/cursos',
    icon: 'play',
  },
  {
    title: 'Mentoria presencial',
    description: 'Conheça o acompanhamento profissional individual.',
    href: '/mentoria',
    icon: 'mentorship',
  },
  {
    title: 'Resultados',
    description: 'Veja experiências, avaliações e transformações.',
    href: '/resultados',
    icon: 'gallery',
  },
  {
    title: 'Localização',
    description: 'Encontre o espaço de atendimento.',
    href: '/contato#localizacao',
    icon: 'pin',
  },
  {
    title: 'Fale conosco',
    description: 'Tire dúvidas pelo WhatsApp.',
    href: whatsappUrlFor('default'),
    icon: 'chat',
    external: true,
  },
]

/**
 * Acesso rápido no estilo aplicativo.
 * Mobile: cartões empilhados com área de toque generosa.
 * Desktop: grade refinada de navegação por serviço.
 */
export function QuickAccess() {
  return (
    <Section tone="cream" spacing="md" id="acesso-rapido" ariaLabel="Acesso rápido">
      <SectionHeading
        eyebrow="Por onde começar"
        title="Escolha o caminho mais próximo do seu objetivo."
        description="Do primeiro agendamento à formação profissional, tudo em um só lugar."
        align="center"
        className="lg:text-center"
      />

      <ul className="mt-10 grid gap-3 sm:gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {quickLinks.map((item, index) => {
          const Icon = iconMap[item.icon]
          const inner = (
            <>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-linen bg-porcelain text-taupe transition-colors duration-300 ease-editorial group-hover:border-taupe/40 group-hover:text-umber-deep">
                <Icon className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-sans text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-umber-deep">
                  {item.title}
                </span>
                <span className="mt-1.5 block text-[0.85rem] leading-relaxed text-umber-soft">
                  {item.description}
                </span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-taupe transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
            </>
          )

          const className =
            'group flex w-full touch-target items-center gap-4 rounded-xl2 border border-linen bg-white/80 p-4 text-left shadow-soft transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:border-taupe/25 hover:shadow-lifted active:translate-y-0 active:shadow-soft sm:p-5'

          return (
            <Reveal as="li" key={item.title} delay={index * 60} className="flex">
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                  aria-label={`${item.title}: ${item.description}`}
                >
                  {inner}
                </a>
              ) : (
                <Link
                  href={item.href}
                  className={className}
                  aria-label={`${item.title}: ${item.description}`}
                >
                  {inner}
                </Link>
              )}
            </Reveal>
          )
        })}

        {/* Cartão institucional que completa a grade no desktop */}
        <Reveal as="li" delay={quickLinks.length * 60} className="hidden lg:flex">
          <div className="flex w-full flex-col justify-between rounded-xl2 border border-taupe/20 bg-umber p-6 text-cream shadow-soft">
            <p className="font-serif text-xl leading-snug">
              Sua pele
              <br />
              Nossa avaliação
              <br />
              <span className="text-champagne-light">Seu resultado</span>
            </p>
            <p className="mt-6 text-[0.8rem] leading-relaxed text-cream/80">
              {siteConfig.role}
            </p>
          </div>
        </Reveal>
      </ul>
    </Section>
  )
}
