import { GreetingScene } from "@/components/GreetingScene"
import { FeaturesMarquee } from "@/components/FeaturesMarquee"
import { AboutSection } from "@/components/AboutSection"

export default function Home() {
  return (
    <main className="relative overflow-hidden selection:bg-accent/20">
      <GreetingScene />
      <FeaturesMarquee />
      <AboutSection />
    </main>
  )
}
