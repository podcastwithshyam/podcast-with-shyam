
"use client"

import React, { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Quote, ArrowRight, Mail, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ContactDialog } from "@/components/ContactDialog"

const highlights = [
  {
    id: "01",
    title: "MEANINGFUL CONVERSATIONS",
    description: "Creating discussions that educate, inspire and encourage action."
  },
  {
    id: "02",
    title: "KNOWLEDGE SHARING",
    description: "Providing a platform where expertise and experience can reach wider audiences."
  },
  {
    id: "03",
    title: "COMMUNITY IMPACT",
    description: "Highlighting stories, initiatives and people creating positive change."
  }
];

export function HostSection() {
  const [activeDialog, setActiveDialog] = useState<"guest" | "contact" | null>(null);

  const closeDialog = () => setActiveDialog(null);

  return (
    <section id="host" className="relative w-full bg-[#050505] py-24 lg:py-32 px-8 md:px-16 lg:px-24 overflow-hidden border-t border-white/5">
      <div className="max-w-screen-2xl mx-auto">
        
        {/* Section Label */}
        <div className="flex items-center gap-2 mb-16 lg:mb-20">
          <div className="w-1.5 h-1.5 rounded-full bg-[#0057FF]" />
          <span className="text-white text-[10px] font-bold tracking-[0.4em] uppercase">
            MEET THE HOST
          </span>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start mb-24 lg:mb-32">
          
          {/* Left Column: Host Image */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative aspect-[3/4] rounded-2xl overflow-hidden group"
          >
            <Image
              src="/host.png"
              alt="Shyam - Founder & Host"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
          </motion.div>

          {/* Right Column: Content */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-white text-6xl lg:text-[7rem] font-[900] tracking-[-0.04em] leading-[0.9] uppercase"
              >
                SHYAM
              </motion.h2>
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/40 text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase border-y border-white/5 py-6"
              >
                <span className="text-white">Founder & Host</span>
                <span className="w-1 h-1 rounded-full bg-white/20 hidden md:block" />
                <span>Independent Podcast Creator</span>
                <span className="w-1 h-1 rounded-full bg-white/20 hidden md:block" />
                <span>Etawah, Uttar Pradesh, India</span>
              </motion.div>
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white/60 text-lg md:text-xl font-medium leading-relaxed max-w-2xl"
            >
              Podcast With Shyam was founded with a simple belief: Every person carries experiences, lessons and ideas that can inspire others and create meaningful change.
            </motion.p>

            <div className="space-y-8 pt-8">
              <div className="space-y-4">
                <span className="text-[#0057FF] text-[10px] font-black tracking-[0.3em] uppercase">
                  THE JOURNEY
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <p className="text-white/40 text-sm leading-relaxed font-medium">
                    What started as a passion for meaningful conversations has grown into a platform dedicated to sharing stories that matter. We exist to amplify voices and uncover valuable insights.
                  </p>
                  <p className="text-white/40 text-sm leading-relaxed font-medium">
                    From healthcare professionals and educators to entrepreneurs and community leaders, every guest brings unique perspectives that deserve to be heard by a wider audience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 border-t border-white/5 pt-16 mb-32">
          {highlights.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-6 group"
            >
              <span className="text-[#0057FF] text-3xl font-[900] tracking-tighter opacity-20 group-hover:opacity-100 transition-opacity">
                {item.id}
              </span>
              <div className="space-y-3">
                <h4 className="text-white text-sm font-black tracking-[0.1em] uppercase">
                  {item.title}
                </h4>
                <p className="text-white/40 text-sm leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Host Quote Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative py-24 lg:py-32 border-y border-white/5 text-center flex flex-col items-center"
        >
          <Quote className="w-20 h-20 text-[#0057FF]/10 mb-8" strokeWidth={1} />
          <h3 className="text-white text-3xl md:text-5xl lg:text-6xl font-[800] tracking-[-0.03em] leading-[1.2] uppercase max-w-5xl">
            "Podcasting is not just about asking questions. It is about discovering stories, sharing wisdom and creating conversations that leave a lasting impact."
          </h3>
          <div className="mt-12 space-y-2">
            <p className="text-white text-lg font-bold uppercase tracking-widest">— SHYAM</p>
            <p className="text-white/30 text-[10px] font-bold tracking-[0.3em] uppercase">Founder & Host</p>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <div id="contact-cta" className="pt-24 lg:pt-32 flex flex-col items-center text-center space-y-12">
          <h4 className="text-white text-3xl md:text-4xl lg:text-5xl font-[900] tracking-[-0.04em] uppercase">
            LET'S CREATE MEANINGFUL <br /> CONVERSATIONS<span className="text-[#0057FF]">.</span>
          </h4>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Button 
              size="lg"
              onClick={() => setActiveDialog("guest")}
              className="bg-[#0057FF] hover:bg-[#0057FF]/90 text-white rounded-full px-10 h-14 text-[12px] font-black uppercase tracking-[0.2em] transition-all group"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Become A Guest
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={() => setActiveDialog("contact")}
              className="border-white/10 hover:border-white/30 text-white bg-transparent rounded-full px-10 h-14 text-[12px] font-black uppercase tracking-[0.2em] transition-all"
            >
              <Mail className="w-4 h-4 mr-2" />
              Contact Shyam
            </Button>
          </div>
        </div>

        {/* Forms - Rendered outside to keep mounted state for smooth transitions */}
        <ContactDialog 
          isOpen={!!activeDialog} 
          onClose={closeDialog} 
          type={activeDialog || "contact"} 
        />

      </div>
    </section>
  )
}
