import { Hero } from "@/components/demo/hero"
import { TrustSection } from "@/components/demo/trust-section"
import { FeatureCards } from "@/components/demo/feature-cards"
import { ApiDemo } from "@/components/demo/api-demo"
import { FinalCTA } from "@/components/demo/final-cta"

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <FeatureCards />
      <ApiDemo />
      <FinalCTA />
    </>
  )
}
