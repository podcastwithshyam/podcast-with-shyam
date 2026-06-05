"use client"

import React from "react"
import { cn } from "@/lib/utils"

const logosRow1 = [
  "Politics & Governance",
  "Social Change",
  "Public Issues",
  "Grassroots Stories"
];

const logosRow2 = [
  "Expert Insights",
  "Real Experiences",
  "Youth Perspectives",
  "Nation Building"
];

const Logo = ({ name }: { name: string }) => {
  return (
    <div className="flex items-center justify-center px-12 lg:px-20">
      <span className="text-white/40 hover:text-white transition-colors duration-500 text-lg md:text-2xl font-black tracking-tighter uppercase whitespace-nowrap">
        {name}
      </span>
    </div>
  );
};

export function FeaturesMarquee() {
  return (
    <section className="relative w-full bg-black py-20 lg:py-32 overflow-hidden border-t border-white/5">
      <div className="flex flex-col items-center justify-center space-y-16">
        
        {/* Label */}
        <div className="flex items-center gap-6 animate-in fade-in duration-1000">
          <div className="h-[1px] w-8 bg-primary/30" />
          <h2 className="text-white/30 text-[10px] font-bold tracking-[0.5em] uppercase">
            T H E M E S
          </h2>
          <div className="h-[1px] w-8 bg-primary/30" />
        </div>

        {/* Marquee Rows */}
        <div className="relative w-full space-y-12">
          {/* Row 1: Forward */}
          <div className="flex overflow-hidden group">
            <div className="flex animate-marquee whitespace-nowrap py-4">
              {[...logosRow1, ...logosRow1].map((logo, index) => (
                <Logo key={`r1-${index}`} name={logo} />
              ))}
            </div>
            {/* Gradient Overlay for Fade effect */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
          </div>

          {/* Row 2: Reverse */}
          <div className="flex overflow-hidden group">
            <div className="flex animate-marquee-reverse whitespace-nowrap py-4">
              {[...logosRow2, ...logosRow2].map((logo, index) => (
                <Logo key={`r2-${index}`} name={logo} />
              ))}
            </div>
          </div>
        </div>

        {/* Sub-label / Accent */}
        <div className="pt-8 opacity-20 group cursor-default">
          <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-all duration-1000 group-hover:w-64" />
        </div>
      </div>
    </section>
  )
}
