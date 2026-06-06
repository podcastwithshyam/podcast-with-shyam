"use client"

import React from "react"
import { motion } from "framer-motion"
import { Mic, Users, Target, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: <Mic className="w-6 h-6 text-primary" />,
    text: "We go beyond news debates to bring you ground-level perspectives, expert insights and stories that truly matter."
  },
  {
    icon: <Users className="w-6 h-6 text-primary" />,
    text: "Our conversations include leaders, experts, changemakers and voices from across fields and communities."
  },
  {
    icon: <Target className="w-6 h-6 text-primary" />,
    text: "Our goal is simple — to inform, create awareness and spark meaningful conversations for a better tomorrow."
  }
];

export function AboutSection() {
  const youtubeUrl = "https://www.youtube.com/@podcastwithshyam7";

  return (
    <section id="about" className="relative w-full bg-black pt-28 pb-16 lg:pt-40 lg:pb-24 px-8 md:px-16 lg:px-24">
      <div className="max-w-screen-2xl mx-auto space-y-12 lg:space-y-16">
        
        {/* Top Header Label */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2"
        >
          <div className="w-1 h-1 rounded-full bg-primary" />
          <span className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase">
            ABOUT
          </span>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Left Column: Title & Intro */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 lg:space-y-8"
          >
            <h2 className="text-white text-4xl lg:text-7xl font-[800] tracking-[-0.04em] leading-[1.1] uppercase">
              ABOUT <br />
              THE <br />
              PODCAST<span className="text-primary">.</span>
            </h2>
            <p className="text-white/40 text-base md:text-lg font-medium max-w-md leading-relaxed">
              Podcast With Shyam is a platform for real conversations on politics, governance, society and the issues that shape our country.
            </p>
            <div className="pt-4">
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer">
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-white/10 hover:border-white/30 text-white bg-transparent rounded-none px-6 h-12 text-[12px] font-bold uppercase tracking-widest transition-all group"
                >
                  Listen to Episodes
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Feature List */}
          <div className="space-y-0">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`flex items-start gap-6 py-6 lg:py-8 ${idx !== features.length - 1 ? 'border-b border-white/5' : ''}`}
              >
                <div className="mt-1 shrink-0">
                  {feature.icon}
                </div>
                <p className="text-white/60 text-base lg:text-lg leading-relaxed font-medium">
                  {feature.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
