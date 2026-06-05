import { GreetingScene } from "@/components/GreetingScene"
import { FeaturesMarquee } from "@/components/FeaturesMarquee"

export default function Home() {
  return (
    <main className="relative overflow-hidden selection:bg-accent/20">
      <GreetingScene />
      <FeaturesMarquee />
    </main>
  )
}
