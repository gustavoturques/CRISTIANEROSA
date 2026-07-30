import { Accordion } from '@/components/ui/Accordion'
import { LinkButton } from '@/components/ui/Button'
import { Section, SectionHeading } from '@/components/ui/Section'
import { homeFaqs } from '@/data/faqs'

export function FaqSection() {
  return (
    <Section id="duvidas" tone="porcelain" spacing="lg" ariaLabel="Dúvidas frequentes">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Dúvidas frequentes"
            title="As perguntas que mais recebemos."
            description="Se a sua dúvida não estiver aqui, o WhatsApp está disponível para o suporte."
          />
          <LinkButton href="/duvidas" variant="secondary" size="sm" withArrow className="mt-7">
            Ver todas as dúvidas
          </LinkButton>
        </div>

        <Accordion items={homeFaqs.map(({ question, answer }) => ({ question, answer }))} />
      </div>
    </Section>
  )
}
