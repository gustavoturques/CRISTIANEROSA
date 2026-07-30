import { AboutPreview } from '@/components/home/AboutPreview'
import { BookingSection } from '@/components/home/BookingSection'
import { CoursesPreview } from '@/components/home/CoursesPreview'
import { FaqSection } from '@/components/home/FaqSection'
import { Hero } from '@/components/home/Hero'
import { LocationSection } from '@/components/home/LocationSection'
import { MentorshipTeaser } from '@/components/home/MentorshipTeaser'
import { QuickAccess } from '@/components/home/QuickAccess'
import { ResultsPreview } from '@/components/home/ResultsPreview'
import { ServicesPreview } from '@/components/home/ServicesPreview'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { homeFaqs } from '@/data/faqs'
import { faqSchema } from '@/lib/schema'

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickAccess />
      <ServicesPreview />
      <ResultsPreview />
      <AboutPreview />
      <CoursesPreview />
      <MentorshipTeaser />
      <TestimonialsSection tone="cream" />
      <BookingSection />
      <FaqSection />
      <LocationSection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(homeFaqs)) }}
      />
    </>
  )
}
