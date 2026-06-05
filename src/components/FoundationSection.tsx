"use client"

import React from "react"
import { motion } from "framer-motion"
import { Mic, Target, Compass, Quote } from "lucide-react"
import { cn } from "@/lib/utils"

const foundationData = [
  {
    label: "MISSION",
    icon: <Mic className="w-6 h-6" />,
    title: "Informing and Inspiring",
    description: "Creating meaningful conversations that inform, inspire and create real-world impact.",
    details: "Through powerful discussions and authentic storytelling, we connect people with ideas, experiences and knowledge that can improve lives."
  },
  {
    label: "VISION",
    icon: <Target className="w-6 h-6" />,
    title: "A Trusted Platform",
    description: "To become one of India's most trusted conversation platforms where leaders, experts, and changemakers share knowledge.",
    details: "We aim to drive positive change by providing a stage for educators, entrepreneurs and visionaries to shape the national discourse."
  },
  {
    label: "PURPOSE",
    icon: <Compass className="w-6 h-6" />,
    title: "Building Community",
    description: "Building a platform where stories create awareness, ideas inspire action and conversations strengthen communities.",
    details: "Our core drive is to transform passive listening into active awareness, fostering a more informed and engaged society."
  }
];

export function FoundationSection() {
  return (
    <section className="relative w-full bg-[#050505] py-24 lg:py-40 px-8 md:px-16 lg:px-24 overflow-hidden border-t border-white/5">
      <div className="max-w-screen-2xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center space-y-8 mb-24 lg:mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <div className="w-1 h-1 rounded-full bg-primary" />
            <span className="text-primary text-[10px] font-bold tracking-[0.4em] uppercase">
              OUR FOUNDATION
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white text-5xl md:text-7xl lg:text-[8rem] font-[900] tracking-[-0.04em] leading-[0.9] uppercase"
          >
            MISSION<span className="text-primary">.</span><br />
            VISION<span className="text-primary">.</span><br />
            PURPOSE<span className="text-primary">.</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-lg md:text-xl font-medium max-w-[700px] leading-relaxed pt-8"
          >
            Podcast With Shyam exists to create meaningful conversations that inform, inspire and create real-world impact.
          </motion.p>
        </div>

        {/* Content Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-24 lg:mb-40">
          {foundationData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative p-10 lg:p-14 border border-white/[0.08] bg-transparent transition-all duration-700 hover:bg-white/[0.02] overflow-hidden"
            >
              {/* Subtle Blue Accent Line */}
              <div className="absolute top-0 left-0 w-0 h-[1px] bg-primary transition-all duration-700 group-hover:w-full" />
              
              <div className="relative z-10 space-y-8">
                <div className="text-primary mb-12 opacity-80 group-hover:opacity-100 transition-opacity">
                  {item.icon}
                </div>
                
                <div className="space-y-4">
                  <span className="text-white/20 text-[10px] font-black tracking-[0.3em] uppercase">
                    {item.label}
                  </span>
                  <h3 className="text-white text-2xl font-[800] tracking-tight">
                    {item.description}
                  </h3>
                </div>

                <p className="text-white/40 text-base leading-relaxed font-medium transition-colors group-hover:text-white/60">
                  {item.details}
                </p>
              </div>

              {/* Decorative Background Element */}
              <div className="absolute -bottom-10 -right-10 text-white/[0.02] select-none pointer-events-none transition-transform duration-1000 group-hover:scale-110">
                {React.cloneElement(item.icon as React.ReactElement, { className: "w-40 h-40" })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Statement */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-5xl mx-auto text-center py-20 border-t border-white/5"
        >
          <Quote className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 text-primary/20" />
          <h4 className="text-white text-3xl md:text-5xl font-[800] tracking-[-0.03em] leading-[1.2] uppercase">
            "We are building more than a podcast. We are building a platform where ideas inspire action, stories create impact and conversations shape communities."
          </h4>
          
          <div className="mt-12 flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-white/10" />
            <span className="text-white/30 text-[11px] font-bold tracking-[0.4em] uppercase">
              A NEW ERA OF DIALOGUE
            </span>
            <div className="h-[1px] w-12 bg-white/10" />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
