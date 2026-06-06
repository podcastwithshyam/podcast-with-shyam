"use client"

import React from "react"
import { motion } from "framer-motion"
import { Youtube, ArrowRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FinalCTA() {
  const youtubeUrl = "https://www.youtube.com/@podcastwithshyam7";

  return (
    <section className="relative w-full bg-[#050505] py-32 lg:py-48 px-8 md:px-16 lg:px-24 overflow-hidden border-t border-white/5">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0057FF]/5 rounded-full blur-[120px] opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        
        {/* Label */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 mb-12"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#0057FF]" />
          <span className="text-[#0057FF] text-[10px] font-bold tracking-[0.4em] uppercase">
            JOIN THE CONVERSATION
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-5xl md:text-7xl lg:text-8xl font-[900] tracking-[-0.04em] leading-[0.95] uppercase mb-10"
        >
          EVERY STORY <br />
          HAS THE POWER <br />
          TO INSPIRE<span className="text-[#0057FF]">.</span>
        </motion.h2>

        {/* Subheading */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/40 text-lg md:text-xl font-medium max-w-2xl leading-relaxed mb-16"
        >
          Discover meaningful conversations with experts, educators, entrepreneurs, leaders and changemakers shaping communities and creating impact.
        </motion.p>

        {/* Quote Block */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="relative py-12 px-8 mb-20 border-y border-white/5"
        >
          <Quote className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 text-[#0057FF]/10" strokeWidth={1} />
          <h3 className="text-white/80 text-xl md:text-2xl font-semibold italic tracking-tight leading-relaxed max-w-3xl">
            "Real stories create awareness. Meaningful conversations inspire action. Knowledge shared today can transform lives tomorrow."
          </h3>
        </motion.div>

        {/* Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-6 mb-12"
        >
          <a href={youtubeUrl} target="_blank" rel="noopener noreferrer">
            <Button 
              size="lg"
              className="bg-[#0057FF] hover:bg-[#0057FF]/90 text-white rounded-full px-12 h-16 text-[13px] font-black uppercase tracking-[0.2em] transition-all group"
            >
              <Youtube className="w-5 h-5 mr-3" />
              Watch On YouTube
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
          <a href="#episodes">
            <Button 
              variant="outline"
              size="lg"
              className="border-white/10 hover:border-white/30 text-white bg-transparent rounded-full px-12 h-16 text-[13px] font-black uppercase tracking-[0.2em] transition-all"
            >
              Explore Episodes
            </Button>
          </a>
        </motion.div>

        {/* Micro Trust */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-white text-[10px] font-bold tracking-[0.3em] uppercase mb-32"
        >
          Growing Community • Meaningful Conversations • Lasting Impact
        </motion.p>

        {/* Final Brand Statement */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="w-full flex flex-col items-center"
        >
          <div className="w-12 h-[1px] bg-[#0057FF] mb-8" />
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-white text-[12px] md:text-[14px] font-black tracking-[0.5em] uppercase opacity-60">
            <span>Real Stories</span>
            <span>Meaningful Conversations</span>
            <span>Lasting Impact</span>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
