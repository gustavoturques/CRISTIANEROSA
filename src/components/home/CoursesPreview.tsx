import { CourseCard } from '@/components/cards/CourseCard'
import { LinkButton } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section, SectionHeading } from '@/components/ui/Section'
import { courses } from '@/data/courses'

export function CoursesPreview() {
  const featured = courses.slice(0, 3)

  return (
    <Section id="cursos" tone="porcelain" spacing="lg" ariaLabel="Cursos e videoaulas">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Cursos e videoaulas"
          title="Conhecimento aplicado para profissionais da estética."
          description="Formações gravadas com acesso liberado pela Hotmart após a confirmação do pagamento."
        />
        <LinkButton href="/cursos" variant="secondary" size="sm" withArrow className="shrink-0">
          Ver catálogo
        </LinkButton>
      </div>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        {featured.map((course, index) => (
          <Reveal as="li" key={course.slug} delay={index * 80}>
            <CourseCard course={course} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
