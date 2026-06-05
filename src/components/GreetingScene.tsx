
"use client"

import React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Button } from "@/components/ui/button"
import { Play, ArrowRight } from "lucide-react"

export function GreetingScene() {
  const desktopHero = PlaceHolderImages.find(img => img.id === "hero-main") || PlaceHolderImages[0];
  const mobileHero = PlaceHolderImages.find(img => img.id === "hero-mobile") || PlaceHolderImages[1];

  const navLinks = [
    "About Us",
    "Media & Awards",
    "Our Ventures",
    "Blogs",
    "Careers",
    "Contact Us"
  ];

  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden">
      
      {/* Shared Navigation */}
      <nav className="absolute top-0 left-0 w-full z-50 px-8 md:px-16 lg:px-24 py-8">
        <div className="flex items-center justify-center md:justify-start gap-6 lg:gap-12 overflow-x-auto no-scrollbar">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-white/40 hover:text-white text-[11px] md:text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap"
            >
              {link}
            </a>
          ))}
        </div>
      </nav>

      {/* --- DESKTOP VERSION --- */}
      <div className="hidden md:flex relative w-full min-h-screen items-center">
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src={desktopHero.imageUrl}
            alt={desktopHero.description}
            fill
            className="object-cover object-[65%_center]"
            priority
            unoptimized={desktopHero.imageUrl.startsWith('/')}
            data-ai-hint="portrait man"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent z-10" />
        </div>

        {/* Content */}
        <div className="relative z-20 w-full max-w-screen-2xl mx-auto px-16 lg:px-24">
          <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="space-y-4">
              <h1 className="text-white text-5xl lg:text-[4.5rem] font-[800] tracking-[-0.04em] leading-[1.1] drop-shadow-2xl uppercase">
                Real conversations. <br />
                That matter<span className="text-primary">.</span>
              </h1>
              <p className="text-white/60 text-lg font-medium max-w-[480px] leading-relaxed drop-shadow-md">
                Ground-level conversations beyond news debates and noise.
              </p>
            </div>

            <div className="flex items-center gap-6 pt-10">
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

      {/* --- MOBILE VERSION --- */}
      <div className="flex md:hidden relative w-full min-h-screen items-end pb-20">
        {/* Mobile Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src={mobileHero.imageUrl}
            alt={mobileHero.description}
            fill
            className="object-cover"
            priority
            unoptimized={mobileHero.imageUrl.startsWith('/')}
            data-ai-hint="portrait portrait"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
        </div>

        {/* Mobile Content */}
        <div className="relative z-20 w-full px-8 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="space-y-4 mb-10">
            <h1 className="text-white text-4xl font-[800] tracking-[-0.04em] leading-tight uppercase">
              Real <br />
              conversations. <br />
              That matter<span className="text-primary">.</span>
            </h1>
            <p className="text-white/60 text-base font-medium max-w-[300px] mx-auto leading-relaxed">
              Ground-level conversations beyond news debates and noise.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <Button 
              className="w-full bg-white text-black rounded-full h-14 text-sm font-bold shadow-2xl"
            >
              <Play className="w-4 h-4 fill-current mr-2" />
              Listen Now
            </Button>
            <button className="flex items-center gap-2 text-white/70 font-bold text-[11px] uppercase tracking-[0.1em]">
              Browse Episodes
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}
