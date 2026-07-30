import { ServiceCard } from '@/components/cards/ServiceCard'
import { LinkButton } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHeading } from '@/components/ui/Section'
import { services } from '@/data/services'

export function ServicesPreview() {
  const featured = services.slice(0, 6)

  return (
    <Section id="procedimentos" tone="porcelain" spacing="lg" ariaLabel="Procedimentos">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Procedimentos e protocolos"
          title="Cuidados definidos a partir de uma avaliação criteriosa."
          description="Cada protocolo é escolhido de forma individual, considerando características, histórico e objetivos."
        />
        <LinkButton href="/procedimentos" variant="secondary" size="sm" withArrow className="shrink-0">
          Ver todos
        </LinkButton>
      </div>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        {featured.map((service, index) => (
          <Reveal as="li" key={service.slug} delay={(index % 3) * 80}>
            <ServiceCard service={service} priority={index < 3} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
