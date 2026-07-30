import { TestimonialCard } from '@/components/cards/TestimonialCard'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHeading } from '@/components/ui/Section'
import { testimonials } from '@/data/testimonials'

export function TestimonialsSection({ tone = 'porcelain' }: { tone?: 'porcelain' | 'cream' }) {
  return (
    <Section tone={tone} spacing="lg" ariaLabel="Depoimentos">
      <SectionHeading
        eyebrow="Depoimentos"
        title="Experiências de quem foi atendida e de quem estudou."
        description="Relatos publicados mediante autorização expressa de cada pessoa."
        align="center"
      />

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {testimonials.map((testimonial, index) => (
          <Reveal as="li" key={testimonial.id} delay={index * 70}>
            <TestimonialCard testimonial={testimonial} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
