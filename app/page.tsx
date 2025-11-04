import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ServiceCards } from "@/components/service-cards"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { HowItWorks } from "@/components/how-it-works"
import { PackagesSection } from "@/components/packages-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ServiceCards />
      <AboutSection />
      <ServicesSection />
      <HowItWorks />
      <PackagesSection />
      <CTASection />
      <Footer />
    </main>
  )
}
