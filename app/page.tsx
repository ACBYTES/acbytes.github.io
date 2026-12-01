import { AboutSection } from "@/components/about-section"
import { HeroSection } from "@/components/hero-section"
import { ClosingCta } from "@/components/home/closing-cta"
import { ConnectScene } from "@/components/home/connect-scene"
import { OutcomesScene } from "@/components/home/outcomes-scene"
import { PlatformScene } from "@/components/home/platform-scene"
import { ServicesSection } from "@/components/home/services-section"
import { WorkSection } from "@/components/home/work-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ConnectScene />
      <PlatformScene />
      <ServicesSection />
      <OutcomesScene />
      <WorkSection />
      <AboutSection />
      <ClosingCta />
    </>
  )
}
