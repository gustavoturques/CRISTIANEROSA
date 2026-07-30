import type { Testimonial } from '@/data/testimonials'

const typeLabels: Record<Testimonial['type'], string> = {
  cliente: 'Atendimento',
  aluno: 'Formação online',
  mentoria: 'Mentoria presencial',
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-card border border-linen bg-white/80 p-6 shadow-soft sm:p-7">
      <span aria-hidden="true" className="font-serif text-4xl leading-none text-taupe-soft">
        &ldquo;
      </span>
      <blockquote className="mt-2 flex-1">
        <p className="text-[0.95rem] leading-relaxed text-umber-soft">{testimonial.quote}</p>
      </blockquote>
      <figcaption className="mt-6 border-t border-linen pt-5">
        <p className="font-sans text-sm font-medium text-umber-deep">{testimonial.name}</p>
        <p className="mt-1 text-[0.72rem] uppercase tracking-[0.14em] text-taupe">
          {typeLabels[testimonial.type]} — {testimonial.context}
        </p>
      </figcaption>
    </figure>
  )
}
