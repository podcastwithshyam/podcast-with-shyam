
"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

const slides = [
  "/sliders/#1.png",
  "/sliders/#2.png",
  "/sliders/#3.png",
  "/sliders/#4.png",
  "/sliders/#5.png",
];

export function ShowcaseSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[90vh] md:h-screen bg-[#050505] overflow-hidden flex flex-col items-center justify-center">
      
      {/* Background Slideshow Layer (Base) */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[currentIndex]}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.15, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url('${slides[currentIndex]}')` }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Grain Texture Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Dark Vigenette & Gradient Overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] opacity-80" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] opacity-60" />

      {/* Subtle Blue Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] z-10 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-screen-2xl mx-auto w-full">
        
        {/* Top Label */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-1 h-1 rounded-full bg-primary" />
          <span className="text-white/40 text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase">
            PODCAST WITH SHYAM
          </span>
        </motion.div>

        {/* Giant Masked Heading */}
        <div className="relative mb-12 select-none pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.h1
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-transparent bg-clip-text text-[14vw] md:text-[11vw] lg:text-[13vw] font-[900] tracking-[-0.05em] leading-[0.85] uppercase text-center bg-cover bg-center transition-all duration-1000"
              style={{ 
                backgroundImage: `url('${slides[currentIndex]}')`,
                WebkitBackgroundClip: 'text'
              }}
            >
              PODCAST <br />
              WITH SHYAM
            </motion.h1>
          </AnimatePresence>
          
          {/* Subtle text shadow/glow fallback for readability */}
          <div className="absolute inset-0 -z-10 text-[14vw] md:text-[11vw] lg:text-[13vw] font-[900] tracking-[-0.05em] leading-[0.85] uppercase text-center text-white/5 blur-sm">
            PODCAST <br />
            WITH SHYAM
          </div>
        </div>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-white/40 text-sm md:text-lg font-medium max-w-[600px] leading-relaxed mb-14"
        >
          Real conversations on politics, society, governance <br className="hidden md:block" /> and the stories shaping India.
        </motion.p>

        {/* CTA Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center gap-6"
        >
          <Button 
            className="bg-white text-black hover:bg-white/90 rounded-full px-10 h-14 text-[13px] font-bold transition-all hover:scale-105 active:scale-95 border-none"
          >
            <Play className="w-4 h-4 fill-current mr-2" />
            WATCH EPISODES
          </Button>
          <Button 
            variant="outline"
            className="border-white/10 text-white hover:bg-white/5 rounded-full px-10 h-14 text-[13px] font-bold transition-all hover:border-white/20"
          >
            EXPLORE CHANNEL
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>

      </div>

      {/* Bottom Cinematic Accent */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#050505] to-transparent z-30" />
    </section>
  )
}
