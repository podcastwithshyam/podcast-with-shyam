
"use client"

import React, { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Button } from "@/components/ui/button"
import { Play, X } from "lucide-react"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Episodes", href: "#episodes" },
  { name: "Host", href: "#host" },
  { name: "Contact", href: "#contact-cta" }
];

export function GreetingScene() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const desktopHero = PlaceHolderImages.find(img => img.id === "hero-main") || PlaceHolderImages[0];
  const mobileHeroImage = "/mobile-version-updated.png";

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const youtubeUrl = "https://www.youtube.com/@podcastwithshyam7";

  return (
    <div id="home" className="relative w-full min-h-screen bg-black overflow-hidden">
      
      {/* Navigation */}
      <nav className="absolute top-0 left-0 w-full z-50 px-8 md:px-16 lg:px-24 py-10">
        <div className="flex items-center justify-between md:justify-start">
          {/* Logo - Hidden on desktop as requested */}
          <div className="flex md:hidden items-center gap-4 group cursor-pointer">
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
            </div>
          </div>

          <button 
            onClick={toggleMenu}
            className="md:hidden ml-auto text-white/70 hover:text-white transition-all flex items-center justify-center p-2 relative z-[110]"
          >
            {isMenuOpen ? (
              <X className="w-8 h-8" />
            ) : (
              <svg width="32" height="12" viewBox="0 0 32 12" fill="none" className="w-9 h-auto">
                <rect x="0" y="0" width="32" height="1.2" fill="currentColor" />
                <rect x="12" y="10" width="20" height="1.2" fill="currentColor" />
              </svg>
            )}
          </button>

          {/* Nav links - aligned to left on desktop */}
          <div className="hidden md:flex items-center gap-8 lg:gap-14">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="relative text-white/30 hover:text-white text-[11px] font-bold tracking-[0.2em] transition-all duration-300 whitespace-nowrap uppercase group/link"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary group-hover/link:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center space-y-8 px-8 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="text-white text-3xl font-[800] tracking-tight uppercase hover:text-primary transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- DESKTOP VERSION --- */}
      <div className="hidden md:flex relative w-full min-h-screen items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={desktopHero.imageUrl}
            alt={desktopHero.description}
            fill
            className="object-cover object-[65%_center]"
            priority
            unoptimized={desktopHero.imageUrl.startsWith('/')}
            data-ai-hint="portrait man"
          />
        </motion.div>

        <div className="relative z-20 w-full max-w-screen-2xl mx-auto px-16 lg:px-24">
          <div className="max-w-2xl space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="space-y-4"
            >
              <h1 className="text-white text-5xl lg:text-[4.5rem] font-[800] tracking-[-0.04em] leading-[1.1] drop-shadow-2xl uppercase">
                Real conversations. <br />
                That matter<span className="text-primary">.</span>
              </h1>
              <p className="text-white/60 text-lg font-medium max-w-[480px] leading-relaxed drop-shadow-md">
                Ground-level conversations beyond news debates and noise.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center gap-6 pt-10"
            >
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg"
                  className="bg-white hover:bg-white/90 text-black rounded-full px-8 h-12 text-[13px] font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.1)] border-none"
                >
                  <Play className="w-4 h-4 fill-current mr-2" />
                  Listen Now
                </Button>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* --- MOBILE VERSION --- */}
      <div className="flex md:hidden relative w-full min-h-screen items-end pb-32">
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

        <div className="relative z-20 w-full px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-4 mb-12"
          >
            <h1 className="text-white text-[2.25rem] font-[800] tracking-[-0.05em] leading-[1.05] uppercase drop-shadow-2xl">
              Real <br />
              conversations. <br />
              That matter<span className="text-primary">.</span>
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col items-center gap-6"
          >
            <a href={youtubeUrl} target="_blank" rel="noopener noreferrer">
              <Button 
                className="bg-white text-black rounded-full px-12 h-14 text-[14px] font-[800] shadow-2xl transition-all active:scale-95 border-none"
              >
                <Play className="w-4 h-4 fill-current mr-2" />
                Listen Now
              </Button>
            </a>
          </motion.div>
        </div>
      </div>

    </div>
  )
}
