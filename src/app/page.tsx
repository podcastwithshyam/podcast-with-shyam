
import { GreetingScene } from "@/components/GreetingScene"
import { FeaturesMarquee } from "@/components/FeaturesMarquee"
import { AboutSection } from "@/components/AboutSection"
import { FoundationSection } from "@/components/FoundationSection"
import { ShowcaseSection } from "@/components/ShowcaseSection"
import { FeaturedEpisodes } from "@/components/FeaturedEpisodes"
import { HostSection } from "@/components/HostSection"
import { FinalCTA } from "@/components/FinalCTA"
import { Footer } from "@/components/Footer"

export default function Home() {
  return (
    <main className="relative overflow-hidden selection:bg-accent/20 bg-[#050505]">
      <GreetingScene />
      <FeaturesMarquee />
      <AboutSection />
      <FoundationSection />
      <FeaturedEpisodes />
      <HostSection />
      <FinalCTA />
      <ShowcaseSection />
      <Footer />
    </main>
  )
}
