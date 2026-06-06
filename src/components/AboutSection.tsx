
"use client"

import React from "react"
import { Mic, Users, Target, Compass, ArrowRight } from "lucide-react"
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

const pillars = [
  {
    icon: <Mic className="w-5 h-5 text-primary" />,
    title: "MEANINGFUL",
    label: "CONVERSATIONS",
    description: "Real discussions that inform, inspire and create awareness."
  },
  {
    icon: <Users className="w-5 h-5 text-primary" />,
    title: "KNOWLEDGE",
    label: "SHARING",
    description: "Bringing expert insights and valuable experiences to a wider audience."
  },
  {
    icon: <Target className="w-6 h-6 text-primary" />,
    title: "COMMUNITY",
    label: "IMPACT",
    description: "Highlighting stories and people creating positive change."
  },
  {
    icon: <Compass className="w-5 h-5 text-primary" />,
    title: "PURPOSE-DRIVEN",
    label: "CONTENT",
    description: "Every episode is created to deliver value and spark meaningful thought."
  }
];

export function AboutSection() {
  return (
    <section className="relative w-full bg-black pt-28 pb-16 lg:pt-40 lg:pb-24 px-8 md:px-16 lg:px-24">
      <div className="max-w-screen-2xl mx-auto space-y-12 lg:space-y-16">
        
        {/* Top Header Label */}
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 rounded-full bg-primary" />
          <span className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase">
            ABOUT
          </span>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Left Column: Title & Intro */}
          <div className="space-y-6 lg:space-y-8">
            <h2 className="text-white text-4xl lg:text-7xl font-[800] tracking-[-0.04em] leading-[1.1] uppercase">
              ABOUT <br />
              THE <br />
              PODCAST<span className="text-primary">.</span>
            </h2>
            <p className="text-white/40 text-base md:text-lg font-medium max-w-md leading-relaxed">
              Podcast With Shyam is a platform for real conversations on politics, governance, society and the issues that shape our country.
            </p>
            <div className="pt-4">
              <Button 
                variant="outline"
                size="lg"
                className="border-white/10 hover:border-white/30 text-white bg-transparent rounded-none px-6 h-12 text-[12px] font-bold uppercase tracking-widest transition-all group"
              >
                Listen to Episodes
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>

          {/* Right Column: Feature List */}
          <div className="space-y-0">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className={`flex items-start gap-6 py-6 lg:py-8 ${idx !== features.length - 1 ? 'border-b border-white/5' : ''}`}
              >
                <div className="mt-1 shrink-0">
                  {feature.icon}
                </div>
                <p className="text-white/60 text-base lg:text-lg leading-relaxed font-medium">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Pillars Card */}
        <div className="mt-16 lg:mt-24 p-8 lg:p-14 border border-white/5 rounded-2xl bg-[#050505] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {pillars.map((item, idx) => (
              <div key={idx} className="space-y-6 flex flex-col items-start text-left">
                <div className="opacity-80">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <div className="flex flex-col">
                    <h3 className="text-white text-2xl lg:text-3xl font-[800] tracking-tight leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-primary text-[10px] font-black tracking-[0.2em] uppercase mt-1">
                      {item.label}
                    </p>
                  </div>
                  <p className="text-white/40 text-[13px] font-medium leading-relaxed max-w-[240px]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
