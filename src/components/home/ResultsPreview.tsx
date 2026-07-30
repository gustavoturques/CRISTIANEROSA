import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider'
import { LinkButton } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/Section'
import { resultCases, resultsDisclaimer } from '@/data/testimonials'

export function ResultsPreview() {
  return (
    <section
      id="resultados"
      aria-label="Resultados"
      className="bg-linen py-16 sm:py-24 lg:py-28"
    >
      <div className="container max-w-content">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_2fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Resultados reais"
              title={
                <>
                  Resultados construídos com avaliação, estratégia e{' '}
                  <em className="font-normal not-italic text-taupe">acompanhamento</em>.
                </>
              }
              description="Arraste o controle de cada imagem para comparar os registros."
            />

            <LinkButton href="/resultados" variant="primary" size="md" withArrow className="mt-8">
              Ver mais resultados
            </LinkButton>

            <p className="mt-8 max-w-sm border-l-2 border-sand pl-4 text-[0.78rem] leading-relaxed text-umber-soft">
              {resultsDisclaimer}
            </p>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resultCases.map((item, index) => (
              <Reveal as="li" key={item.id} delay={index * 80}>
                <BeforeAfterSlider item={item} />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
