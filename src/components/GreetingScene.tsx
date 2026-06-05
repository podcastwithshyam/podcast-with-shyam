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
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-12 lg:px-16 py-10">
        <div className="max-w-xl space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
          
          {/* Top Label */}
          <div className="flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-1000">
            <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full backdrop-blur-md">
              <Mic2 className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] font-bold tracking-[0.15em] text-primary uppercase">New Episodes</span>
            </div>
            <span className="text-[10px] font-semibold tracking-[0.1em] text-white/60 uppercase">
              Mon & Thu
            </span>
          </div>

          {/* Headline */}
          <div className="space-y-3">
            <h1 className="text-white text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] drop-shadow-2xl">
              Better <br />
              everyday<span className="text-primary">.</span>
            </h1>
            <div className="w-12 h-1 bg-primary/40 rounded-full" />
            <p className="text-white/90 text-sm md:text-lg font-medium max-w-md leading-relaxed drop-shadow-md">
              Science-backed conversations on mindset, performance and life.
            </p>
          </div>

          {/* Feature Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-white/[0.02] backdrop-blur-xl border border-white/5 p-4 rounded-xl space-y-1.5 hover:bg-white/[0.06] transition-all group">
              <Brain className="w-5 h-5 text-primary/80 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-[11px] uppercase tracking-wider">Science</h3>
                <p className="text-white/50 text-[10px] leading-tight">Evidence based insights.</p>
              </div>
            </div>
            
            <div className="bg-white/[0.02] backdrop-blur-xl border border-white/5 p-4 rounded-xl space-y-1.5 hover:bg-white/[0.06] transition-all group">
              <Target className="w-5 h-5 text-primary/80 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-[11px] uppercase tracking-wider">Practical</h3>
                <p className="text-white/50 text-[10px] leading-tight">Daily action steps.</p>
              </div>
            </div>

            <div className="bg-white/[0.02] backdrop-blur-xl border border-white/5 p-4 rounded-xl space-y-1.5 hover:bg-white/[0.06] transition-all group">
              <MessageCircle className="w-5 h-5 text-primary/80 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-bold text-[11px] uppercase tracking-wider">Raw</h3>
                <p className="text-white/50 text-[10px] leading-tight">Unfiltered talk.</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 text-sm font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 border-none"
            >
              <Play className="w-4 h-4 fill-current mr-2" />
              Listen Now
            </Button>
            
            <button className="flex items-center gap-2 text-white/80 hover:text-white font-bold text-[11px] uppercase tracking-[0.1em] transition-colors group">
              Episodes
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
        </div>
      </div>
    </div>
  )
}