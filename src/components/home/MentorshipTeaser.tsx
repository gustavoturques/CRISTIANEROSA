import { LinkButton } from '@/components/ui/Button'
import { Check } from '@/components/ui/Icons'
import { SectionHeading } from '@/components/ui/Section'
import { mentorship } from '@/data/mentorship'

export function MentorshipTeaser() {
  return (
    <section aria-label="Mentoria presencial" className="bg-umber py-16 sm:py-24 lg:py-28">
      <div className="container max-w-content">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
          <div>
            <SectionHeading
              eyebrow={mentorship.eyebrow}
              title={mentorship.headline}
              description={mentorship.subheadline}
              inverted
            />

            <div className="mt-10 flex flex-col flex-wrap gap-3 sm:flex-row">
              <LinkButton
                href="/mentoria"
                variant="checkout"
                size="lg"
                withArrow
                fullWidth
                className="sm:w-auto"
              >
                Quero participar da mentoria
              </LinkButton>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {mentorship.methodology.map((step) => (
              <li
                key={step.step}
                className="rounded-card border border-cream/15 bg-cream/[0.06] p-5 backdrop-blur-[1px]"
              >
                <p className="font-serif text-2xl text-champagne-light">{step.step}</p>
                <p className="mt-2 font-sans text-[0.85rem] font-medium text-cream">{step.title}</p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-cream/80">
                  {step.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-3 border-t border-cream/12 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {mentorship.topics.map((topic) => (
            <li key={topic} className="flex items-center gap-3 text-[0.88rem] text-cream/75">
              <Check className="h-4 w-4 shrink-0 text-champagne-light" />
              {topic}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
