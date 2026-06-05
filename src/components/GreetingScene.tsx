"use client"

import React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Button } from "@/components/ui/button"
import { Brain, Target, MessageCircle, Play, ArrowRight, Mic2 } from "lucide-react"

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
          className="object-cover opacity-40 grayscale"
          priority
          unoptimized={heroImage.imageUrl.startsWith('/')}
          data-ai-hint="portrait man"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20">
        <div className="max-w-2xl space-y-10">
          
          {/* Top Label */}
          <div className="flex items-center gap-4 animate-in fade-in slide-in-from-top-4 duration-700">
            <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
              <Mic2 className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-bold tracking-widest text-primary uppercase">New Episodes</span>
            </div>
            <span className="text-[10px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
              Every Monday & Thursday
            </span>
          </div>

          {/* Headline */}
          <div className="space-y-4 animate-in fade-in slide-in-from-left-8 duration-700 delay-100">
            <h1 className="text-white text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[0.9]">
              Better <br />
              everyday<span className="text-primary">.</span>
            </h1>
            <div className="w-16 h-1 bg-primary/40 rounded-full" />
            <p className="text-muted-foreground text-lg md:text-xl font-medium max-w-lg leading-relaxed">
              Science-backed conversations on mindset, performance and life.
            </p>
          </div>

          {/* Feature Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-3 hover:bg-white/[0.07] transition-colors group">
              <Brain className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-sm">Science-backed</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">Evidence over opinions.</p>
              </div>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-3 hover:bg-white/[0.07] transition-colors group">
              <Target className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-sm">Practical</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">Takeaways you can use daily.</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-3 hover:bg-white/[0.07] transition-colors group">
              <MessageCircle className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-sm">Real Conversations</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">Raw, honest & unfiltered.</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-8 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-7 text-base font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_-5px_rgba(59,130,246,0.5)] border-none"
            >
              <Play className="w-5 h-5 fill-current mr-2" />
              Listen to Podcast
            </Button>
            
            <button className="flex items-center gap-2 text-white/70 hover:text-white font-bold text-sm transition-colors group">
              View Episodes
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
        </div>
      </div>
    </div>
  )
}
