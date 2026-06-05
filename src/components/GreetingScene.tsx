
"use client"

import React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Button } from "@/components/ui/button"
import { Play, ArrowRight } from "lucide-react"

export function GreetingScene() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-main") || PlaceHolderImages[0];

  return (
    <div className="relative w-full min-h-screen flex items-center bg-black overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover object-[65%_center]"
          priority
          unoptimized={heroImage.imageUrl.startsWith('/')}
          data-ai-hint="portrait man"
        />
        {/* Subtle vignette for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
      </div>

      {/* Content Container */}
      <div className="relative z-20 w-full max-w-screen-2xl mx-auto px-8 md:px-16 lg:px-24">
        <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-left-8 duration-1000">
          
          {/* Premium Pill Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full backdrop-blur-md">
            <span className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase">
              New Episodes
            </span>
            <div className="w-1 h-1 rounded-full bg-primary/40" />
            <span className="text-[10px] font-semibold tracking-[0.1em] text-white/50 uppercase">
              Mon & Thu
            </span>
          </div>

          {/* Editorial Headline */}
          <div className="space-y-4">
            <h1 className="text-white text-6xl md:text-8xl lg:text-[7rem] font-[800] tracking-[-0.05em] leading-[0.85] drop-shadow-2xl uppercase">
              Build.<br />
              Evolve.<br />
              Think.<br />
              Grow<span className="text-primary">.</span>
            </h1>
            
            <p className="text-white/60 text-sm md:text-lg font-medium max-w-[380px] leading-relaxed drop-shadow-md">
              Science-backed conversations on performance, mindset and personal growth.
            </p>
          </div>

          {/* Refined Actions Group */}
          <div className="flex items-center gap-6 pt-4">
            <Button 
              size="lg"
              className="bg-white hover:bg-white/90 text-black rounded-full px-8 h-12 text-[13px] font-bold transition-all hover:scale-105 active:scale-95 shadow-2xl border-none"
            >
              <Play className="w-4 h-4 fill-current mr-2" />
              Listen Now
            </Button>
            
            <button className="flex items-center gap-2 text-white/70 hover:text-white font-bold text-[12px] uppercase tracking-[0.1em] transition-colors group">
              Browse Episodes
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
        </div>
      </div>
    </div>
  )
}
