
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
          className="object-cover"
          priority
          unoptimized={heroImage.imageUrl.startsWith('/')}
          data-ai-hint="portrait man"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-12">
        <div className="max-w-2xl space-y-10">
          
          {/* Top Label */}
          <div className="flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-1000">
            <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full backdrop-blur-md">
              <Mic2 className="w-4 h-4 text-primary" />
              <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-primary uppercase">New Episodes</span>
            </div>
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.1em] text-white/60 uppercase">
              Mon & Thu
            </span>
          </div>

          {/* Headline */}
          <div className="space-y-4 animate-in fade-in slide-in-from-left-8 duration-1000 delay-100">
            <h1 className="text-white text-5xl md:text-6xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] drop-shadow-lg">
              Better <br />
              everyday<span className="text-primary">.</span>
            </h1>
            <div className="w-16 h-1.5 bg-primary/40 rounded-full" />
            <p className="text-white/90 text-base md:text-xl font-medium max-w-lg leading-relaxed drop-shadow-sm">
              Science-backed conversations on mindset, performance and life.
            </p>
          </div>

          {/* Feature Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
            <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-5 rounded-2xl space-y-2 hover:bg-white/[0.08] transition-all group">
              <Brain className="w-6 h-6 text-primary/80 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wide">Science</h3>
                <p className="text-white/50 text-xs leading-tight">Evidence based insights.</p>
              </div>
            </div>
            
            <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-5 rounded-2xl space-y-2 hover:bg-white/[0.08] transition-all group">
              <Target className="w-6 h-6 text-primary/80 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wide">Practical</h3>
                <p className="text-white/50 text-xs leading-tight">Daily action steps.</p>
              </div>
            </div>

            <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-5 rounded-2xl space-y-2 hover:bg-white/[0.08] transition-all group">
              <MessageCircle className="w-6 h-6 text-primary/80 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wide">Raw</h3>
                <p className="text-white/50 text-xs leading-tight">Unfiltered talk.</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-8 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 h-14 text-base font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 border-none"
            >
              <Play className="w-5 h-5 fill-current mr-2" />
              Listen Now
            </Button>
            
            <button className="flex items-center gap-2 text-white/80 hover:text-white font-bold text-sm uppercase tracking-wider transition-colors group">
              Episodes
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
        </div>
      </div>
    </div>
  )
}
