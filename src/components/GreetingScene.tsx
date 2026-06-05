"use client"

import React, { useEffect, useState } from "react"
import { generateMoodBasedGreeting } from "@/ai/flows/generative-mood-based-greeting"
import { RippleEffect } from "./RippleEffect"
import { Sparkles, Sun, Moon, Coffee, Heart, Zap } from "lucide-react"
import { Button } from "@/components/ui/ui/button"

const LOCALIZED_HELLOS = [
  "Hello", "Bonjour", "Hola", "Ciao", "Namaste", "Konnichiwa", "Aloha", "Salut"
]

const MOODS = [
  { id: "energetic", icon: <Zap className="w-4 h-4" />, label: "Energetic" },
  { id: "calm", icon: <Heart className="w-4 h-4" />, label: "Calm" },
  { id: "productive", icon: <Coffee className="w-4 h-4" />, label: "Productive" },
]

export function GreetingScene() {
  const [greeting, setGreeting] = useState("Hello")
  const [currentHelloIndex, setCurrentHelloIndex] = useState(0)
  const [isAiGreeting, setIsAiGreeting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [mood, setMood] = useState<string | undefined>()

  useEffect(() => {
    if (isAiGreeting) return

    const interval = setInterval(() => {
      setCurrentHelloIndex((prev) => (prev + 1) % LOCALIZED_HELLOS.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [isAiGreeting])

  useEffect(() => {
    if (!isAiGreeting) {
      setGreeting(LOCALIZED_HELLOS[currentHelloIndex])
    }
  }, [currentHelloIndex, isAiGreeting])

  const triggerAiGreeting = async (selectedMood?: string) => {
    setIsLoading(true)
    try {
      const hour = new Date().getHours()
      let timeOfDay = "night"
      if (hour >= 5 && hour < 12) timeOfDay = "morning"
      else if (hour >= 12 && hour < 17) timeOfDay = "afternoon"
      else if (hour >= 17 && hour < 21) timeOfDay = "evening"

      const response = await generateMoodBasedGreeting({
        mood: selectedMood,
        timeOfDay
      })

      setGreeting(response.greetingMessage)
      setIsAiGreeting(true)
      setMood(selectedMood)
    } catch (error) {
      console.error("Failed to generate greeting", error)
    } finally {
      setIsLoading(false)
    }
  }

  const reset = () => {
    setIsAiGreeting(false)
    setMood(undefined)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-background transition-all duration-1000">
      <div className="absolute top-12 flex items-center gap-2 text-primary/40 animate-float">
        {new Date().getHours() >= 6 && new Date().getHours() < 18 ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
        <span className="text-xs font-semibold tracking-widest uppercase">Hélo Experience</span>
      </div>

      <RippleEffect className="group relative z-10 p-12 rounded-[3rem] transition-transform duration-500 hover:scale-105">
        <div className="animate-in fade-in zoom-in duration-1000">
          <h1 className="text-7xl md:text-9xl font-extrabold tracking-tighter text-primary drop-shadow-sm select-none">
            {greeting}
          </h1>
          {isAiGreeting && (
            <div className="mt-4 flex items-center justify-center gap-2 text-accent font-medium animate-in slide-in-from-bottom-2">
              <Sparkles className="w-4 h-4 fill-accent" />
              <span className="text-sm">Personalized for you</span>
            </div>
          )}
        </div>
      </RippleEffect>

      <div className="mt-24 space-y-8 animate-in fade-in slide-in-from-bottom-4 delay-500 duration-1000">
        <div className="flex flex-wrap justify-center gap-4">
          {MOODS.map((m) => (
            <button
              key={m.id}
              onClick={() => triggerAiGreeting(m.id)}
              disabled={isLoading}
              className={`flex items-center gap-2 px-6 py-3 rounded-full border-2 transition-all duration-300 ${
                mood === m.id 
                  ? "bg-primary border-primary text-white scale-110 shadow-lg" 
                  : "bg-transparent border-primary/20 text-primary/60 hover:border-primary/50 hover:bg-primary/5"
              }`}
            >
              {m.icon}
              <span className="text-sm font-semibold">{m.label}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4">
          {!isAiGreeting ? (
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              Tap the message for a ripple or choose a mood to generate a unique greeting.
            </p>
          ) : (
            <button 
              onClick={reset}
              className="text-xs font-bold text-accent hover:underline uppercase tracking-widest"
            >
              Return to Cycle
            </button>
          )}
        </div>
      </div>

      <div className="fixed bottom-12 text-[10px] font-bold tracking-[0.3em] uppercase opacity-20 pointer-events-none">
        Zen Typography & AI Harmony
      </div>
    </div>
  )
}