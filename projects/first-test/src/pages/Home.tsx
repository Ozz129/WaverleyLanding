import CtaSection from '../components/sections/CtaSection'
import FaqSection from '../components/sections/FaqSection'
import FeaturedDishesSection from '../components/sections/FeaturedDishesSection'
import HeroSection from '../components/sections/HeroSection'
import PillarsSection from '../components/sections/PillarsSection'
import RegionsSection from '../components/sections/RegionsSection'
import StorySection from '../components/sections/StorySection'
import TechniquesSection from '../components/sections/TechniquesSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import { landingContent } from '../lib/content'

export default function Home() {
  return (
    <main className="page">
      <HeroSection {...landingContent.hero} />
      <FeaturedDishesSection dishes={landingContent.featuredDishes} />
      <PillarsSection pillars={landingContent.valuePillars} />
      <RegionsSection regions={landingContent.regionalDishes} />
      <TechniquesSection techniques={landingContent.techniques} />
      <StorySection {...landingContent.storytelling} />
      <TestimonialsSection testimonials={landingContent.testimonials} />
      <FaqSection items={landingContent.faqs} />
      <CtaSection brand={landingContent.brand} {...landingContent.cta} />
    </main>
  )
}

