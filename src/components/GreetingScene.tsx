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
        <div className="max-w-[320px] space-y-4">
          
          {/* Top Label */}
          <div className="flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-1000">
            <div className="flex items-center gap-1.5 bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full backdrop-blur-md">
              <Mic2 className="w-2.5 h-2.5 text-primary" />
              <span className="text-[7px] font-bold tracking-[0.2em] text-primary uppercase">New Episodes</span>
            </div>
            <span className="text-[7px] font-semibold tracking-[0.1em] text-white/60 uppercase">
              Mon & Thu
            </span>
          </div>

          {/* Headline */}
          <div className="space-y-1.5 animate-in fade-in slide-in-from-left-8 duration-1000 delay-100">
            <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1] drop-shadow-sm">
              Better <br />
              everyday<span className="text-primary">.</span>
            </h1>
            <div className="w-6 h-0.5 bg-primary/40 rounded-full" />
            <p className="text-white/80 text-[11px] md:text-[12px] font-medium max-w-[240px] leading-relaxed drop-shadow-sm">
              Science-backed conversations on mindset, performance and life.
            </p>
          </div>

          {/* Feature Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1.5 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/5 p-2.5 rounded-lg space-y-1.5 hover:bg-white/[0.06] transition-all group">
              <Brain className="w-3.5 h-3.5 text-primary/80 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-[9px] uppercase tracking-wide">Science</h3>
                <p className="text-white/50 text-[8px] leading-tight">Evidence based.</p>
              </div>
            </div>
            
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/5 p-2.5 rounded-lg space-y-1.5 hover:bg-white/[0.06] transition-all group">
              <Target className="w-3.5 h-3.5 text-primary/80 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-[9px] uppercase tracking-wide">Practical</h3>
                <p className="text-white/50 text-[8px] leading-tight">Daily takeaways.</p>
              </div>
            </div>

            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/5 p-2.5 rounded-lg space-y-1.5 hover:bg-white/[0.06] transition-all group">
              <MessageCircle className="w-3.5 h-3.5 text-primary/80 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-[9px] uppercase tracking-wide">Raw</h3>
                <p className="text-white/50 text-[8px] leading-tight">Unfiltered talk.</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 pt-1 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            <Button 
              size="sm"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-4 h-8 text-[11px] font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20 border-none"
            >
              <Play className="w-3 h-3 fill-current mr-1.5" />
              Listen Now
            </Button>
            
            <button className="flex items-center gap-1 text-white/80 hover:text-white font-bold text-[10px] uppercase tracking-wider transition-colors group">
              Episodes
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
          
        </div>
      </div>
    </div>
  )
}
