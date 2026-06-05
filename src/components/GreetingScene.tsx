
"use client"

import React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Button } from "@/components/ui/button"
import { Play, ArrowRight } from "lucide-react"

export function GreetingScene() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-main") || PlaceHolderImages[0];

  const navLinks = [
    "About Us",
    "Media & Awards",
    "Our Ventures",
    "Blogs",
    "Careers",
    "Contact Us"
  ];

  return (
    <div className="relative w-full min-h-screen flex items-center bg-black overflow-hidden">
      {/* Premium Top Navigation */}
      <nav className="absolute top-0 left-0 w-full z-50 px-8 md:px-16 lg:px-24 py-8">
        <div className="flex items-center justify-center md:justify-start gap-8 lg:gap-12">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-white/60 hover:text-white text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap"
            >
              {link}
            </a>
          ))}
        </div>
      </nav>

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
        {/* Subtle Vignette for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10" />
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
            <h1 className="text-white text-4xl md:text-5xl lg:text-[4.5rem] font-[800] tracking-[-0.04em] leading-[1.1] drop-shadow-2xl uppercase">
              Master the science <br />
              of human growth<span className="text-primary">.</span>
            </h1>
            
            <p className="text-white/60 text-sm md:text-lg font-medium max-w-[480px] leading-relaxed drop-shadow-md">
              Actionable conversations on high performance, mindset shifting, and the biology of personal evolution.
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
