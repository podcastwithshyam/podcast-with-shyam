"use client"

import React from "react"
import { motion } from "framer-motion"
import { Mic, Target, Compass, Quote } from "lucide-react"

const foundationData = [
  {
    label: "MISSION",
    icon: <Mic className="w-5 h-5" />,
    title: "Informing and Inspiring",
    description: "Creating conversations that inform, inspire and create real-world impact.",
    details: "Connecting people with ideas and knowledge that improve lives through authentic storytelling."
  },
  {
    label: "VISION",
    icon: <Target className="w-5 h-5" />,
    title: "A Trusted Platform",
    description: "India's most trusted platform for leaders and changemakers to share knowledge.",
    details: "Driving positive change by providing a stage for visionaries to shape the national discourse."
  },
  {
    label: "PURPOSE",
    icon: <Compass className="w-5 h-5" />,
    title: "Building Community",
    description: "A space where stories inspire action and conversations strengthen communities.",
    details: "Transforming passive listening into active awareness for a more informed society."
  }
];

export function FoundationSection() {
  return (
    <section className="relative w-full bg-[#050505] py-20 lg:py-28 px-8 md:px-16 lg:px-24 overflow-hidden border-t border-white/5">
      <div className="max-w-screen-xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center space-y-6 mb-16 lg:mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white text-4xl md:text-6xl lg:text-7xl font-[900] tracking-[-0.04em] leading-[1] uppercase"
          >
            MISSION<span className="text-primary">.</span> VISION<span className="text-primary">.</span> PURPOSE<span className="text-primary">.</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-base md:text-lg font-medium max-w-[600px] leading-relaxed"
          >
            Podcast With Shyam exists to create meaningful conversations that inform, inspire and create real-world impact.
          </motion.p>
        </div>

        {/* Content Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-16 lg:mb-24">
          {foundationData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative p-8 lg:p-10 border border-white/[0.08] bg-transparent transition-all duration-700 hover:bg-white/[0.02] overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-0 h-[1px] bg-primary transition-all duration-700 group-hover:w-full" />
              
              <div className="relative z-10 space-y-6">
                <div className="text-primary opacity-80 group-hover:opacity-100 transition-opacity">
                  {item.icon}
                </div>
                
                <div className="space-y-3">
                  <span className="text-white/20 text-[9px] font-black tracking-[0.3em] uppercase">
                    {item.label}
                  </span>
                  <h3 className="text-white text-xl font-[800] tracking-tight leading-snug">
                    {item.description}
                  </h3>
                </div>

                <p className="text-white/40 text-sm leading-relaxed font-medium transition-colors group-hover:text-white/60">
                  {item.details}
                </p>
              </div>

              <div className="absolute -bottom-6 -right-6 text-white/[0.02] select-none pointer-events-none transition-transform duration-1000 group-hover:scale-110">
                {React.cloneElement(item.icon as React.ReactElement, { className: "w-24 h-24" })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Statement */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto text-center py-12 border-t border-white/5"
        >
          <Quote className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 text-primary/10" />
          <h4 className="text-white text-2xl md:text-3xl lg:text-4xl font-[800] tracking-[-0.03em] leading-[1.3] uppercase">
            "We are building more than a podcast. We are building a platform where ideas inspire action and stories create impact."
          </h4>
          
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-[1px] w-8 bg-white/10" />
            <span className="text-white/30 text-[9px] font-bold tracking-[0.4em] uppercase">
              A NEW ERA OF DIALOGUE
            </span>
            <div className="h-[1px] w-8 bg-white/10" />
          </div>
        </motion.div>

      </div>
    </section>
  )
}