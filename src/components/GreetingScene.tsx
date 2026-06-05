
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
      <nav className="absolute top-0 left-0 w-full z-50 px-8 md:px-16 lg:px-24 py-10 transition-all duration-500">
        <div className="flex items-center justify-between">
          {/* Branding - Transformed into a premium announcement identity. Hidden on desktop as requested. */}
          <div className="flex md:hidden items-center gap-4 group cursor-pointer">
            {/* Modern Status Indicator */}
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
                <div className="relative w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.8)]" />
              </div>
            </div>
            
            <div className="flex flex-col">
              <span className="text-white text-[10px] md:text-xs font-black tracking-[0.25em] uppercase leading-none transition-all duration-300 group-hover:text-primary">
                Podcast with Shyam
              </span>
              <div className="flex items-center gap-2 mt-1.5 overflow-hidden">
                <span className="text-[7px] md:text-[8px] text-white/30 font-bold tracking-[0.15em] uppercase whitespace-nowrap">
                  Broadcast // Real Stories
                </span>
                <div className="h-[1px] w-0 bg-primary group-hover:w-8 transition-all duration-500 ease-in-out" />
              </div>
            </div>
          </div>

          {/* Premium Mobile Menu Trigger - Refined Asymmetric Design */}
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

          {/* Desktop Links - Enhanced with animated underlines and spacing */}
          <div className="hidden md:flex items-center gap-8 lg:gap-14">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="relative text-white/30 hover:text-white text-[11px] font-bold tracking-[0.2em] transition-all duration-300 whitespace-nowrap uppercase group/link"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary group-hover/link:w-full transition-all duration-300" />
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Premium Mobile Menu Overlay */}
      <div className={cn(
        "fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl transition-all duration-700 ease-in-out md:hidden flex flex-col items-center justify-center p-8",
        isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}>
        {/* Secondary Close Icon in Overlay */}
        <button 
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-10 right-8 text-white/20 hover:text-white transition-all duration-500 hover:rotate-180 hover:scale-110 active:scale-90"
          aria-label="Close Menu"
        >
          <X className={cn(
            "w-10 h-10 transition-transform duration-700 ease-out",
            isMenuOpen ? "animate-in fade-in zoom-in-75 spin-in-90 duration-1000" : ""
          )} />
        </button>

        <div className="flex flex-col items-center gap-10">
          {navLinks.map((link, i) => (
            <a
              key={link}
              href="#"
              onClick={() => setIsMenuOpen(false)}
              className={cn(
                "text-white text-4xl font-[900] tracking-tighter uppercase hover:text-primary transition-all transform duration-700",
                isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              )}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {link}
            </a>
          ))}
          
          <div className={cn(
            "mt-16 w-16 h-[1px] bg-primary/50 transition-all duration-1000 delay-500",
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
            </div>
          </div>
        </div>
      </div>

      {/* --- MOBILE VERSION --- */}
      <div className="flex md:hidden relative w-full min-h-screen items-end pb-12">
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
          </div>
        </div>
      </div>

    </div>
  )
}
