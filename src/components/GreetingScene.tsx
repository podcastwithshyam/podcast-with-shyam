"use client"

import React, { useState } from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Button } from "@/components/ui/button"
import { Play, ArrowRight, X } from "lucide-react"
import { cn } from "@/lib/utils"

export function GreetingScene() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const desktopHero = PlaceHolderImages.find(img => img.id === "hero-main") || PlaceHolderImages[0];
  const mobileHeroImage = "/mobile-version-updated.png";

  const navLinks = [
    "About Us",
    "Media & Awards",
    "Our Ventures",
    "Blogs",
    "Careers",
    "Contact Us"
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden">
      
      {/* Navigation */}
      <nav className="absolute top-0 left-0 w-full z-50 px-8 md:px-16 lg:px-24 py-8">
        <div className="flex items-center justify-between">
          {/* Branding */}
          <div className="flex items-center">
            <span className="text-white text-xs md:text-sm font-bold tracking-[0.2em] uppercase">
              Podcast with Shyam
            </span>
          </div>

          {/* Premium Mobile Menu Trigger - Asymmetric Staggered Design shifted to Right */}
          <button 
            onClick={toggleMenu}
            className="md:hidden ml-auto text-white/70 hover:text-white transition-all flex items-center justify-center p-2 relative z-[110]"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? (
              <X className="w-8 h-8 animate-in spin-in-90 duration-500 ease-out" />
            ) : (
              <svg 
                width="32" 
                height="12" 
                viewBox="0 0 32 12" 
                fill="none" 
                className="w-9 h-auto animate-in fade-in zoom-in-95 duration-500 ease-out"
              >
                {/* Top line - Full width */}
                <rect x="0" y="0" width="32" height="1.2" fill="currentColor" />
                {/* Bottom line - Staggered/Shortened for premium feel */}
                <rect x="12" y="10" width="20" height="1.2" fill="currentColor" />
              </svg>
            )}
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-12">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/40 hover:text-white text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Premium Mobile Menu Overlay */}
      <div className={cn(
        "fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl transition-all duration-500 ease-in-out md:hidden flex flex-col items-center justify-center p-8",
        isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}>
        {/* Secondary Close Icon in Overlay */}
        <button 
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors"
          aria-label="Close Menu"
        >
          <X className="w-8 h-8" />
        </button>

        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <a
              key={link}
              href="#"
              onClick={() => setIsMenuOpen(false)}
              className={cn(
                "text-white text-3xl font-[800] tracking-tight uppercase hover:text-primary transition-all transform duration-500",
                isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              )}
              style={{ transitionDelay: `${i * 75}ms` }}
            >
              {link}
            </a>
          ))}
          
          <div className={cn(
            "mt-12 w-12 h-[2px] bg-primary transition-all duration-1000 delay-500",
            isMenuOpen ? "scale-x-100" : "scale-x-0"
          )} />
        </div>
      </div>

      {/* --- DESKTOP VERSION --- */}
      <div className="hidden md:flex relative w-full min-h-screen items-center">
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
        </div>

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
      <div className="flex md:hidden relative w-full min-h-screen items-end pb-24">
        <div className="absolute inset-0 z-0">
          <Image
            src={mobileHeroImage}
            alt="Mobile Background"
            fill
            className="object-cover object-[5%_center]"
            priority
            unoptimized
          />
        </div>

        <div className="relative z-20 w-full px-8 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="space-y-4 mb-12">
            <h1 className="text-white text-[2.75rem] font-[800] tracking-[-0.05em] leading-[1.05] uppercase drop-shadow-2xl">
              Real <br />
              conversations. <br />
              That matter<span className="text-primary">.</span>
            </h1>
          </div>

          <div className="flex flex-col items-center gap-6">
            <Button 
              className="bg-white text-black rounded-full px-12 h-14 text-[14px] font-[800] shadow-2xl transition-all active:scale-95 border-none"
            >
              <Play className="w-4 h-4 fill-current mr-2" />
              Listen Now
            </Button>
            
            <button className="flex items-center justify-center gap-2 text-white/70 hover:text-white font-bold text-[12px] uppercase tracking-[0.15em] transition-colors group">
              Browse Episodes
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}