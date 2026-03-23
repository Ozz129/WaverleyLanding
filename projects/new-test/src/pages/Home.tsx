import BenefitsSection from '../components/sections/BenefitsSection'
import CtaSection from '../components/sections/CtaSection'
import FaqSection from '../components/sections/FaqSection'
import HeroSection from '../components/sections/HeroSection'
import ServicesSection from '../components/sections/ServicesSection'

function Home() {
  return (
    <main className="page">
      <HeroSection />
      <ServicesSection />
      <BenefitsSection />
      <FaqSection />
      <CtaSection />
      <footer className="footer">
        <p>Placeholder de marca: Entrenamiento Canino Pro</p>
      </footer>
    </main>
  )
}

export default Home
