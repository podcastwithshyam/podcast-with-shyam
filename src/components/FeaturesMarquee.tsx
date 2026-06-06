"use client"

import React from "react"
import { cn } from "@/lib/utils"

const logosRow1 = [
  "Healthcare & Medical Experts",
  "Education & Career Guidance",
  "Entrepreneurship & Business",
  "Social Leadership"
];

const logosRow2 = [
  "Public Policy & Governance",
  "Community Development",
  "Motivation & Personal Growth",
  "Success Stories & Life Lessons"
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
    <section id="categories" className="relative w-full bg-black py-10 lg:py-16 overflow-hidden border-t border-white/5">
      <div className="flex flex-col items-center justify-center space-y-8">
        
        {/* Label */}
        <div className="flex items-center gap-6 animate-in fade-in duration-1000">
          <div className="h-[1px] w-8 bg-primary/30" />
          <h2 className="text-white text-[10px] font-bold tracking-[0.5em] uppercase">
            E X P L O R E
          </h2>
          <div className="h-[1px] w-8 bg-primary/30" />
        </div>

        {/* Marquee Rows */}
        <div className="relative w-full space-y-6">
          {/* Row 1: Forward */}
          <div className="flex overflow-hidden group">
            <div className="flex animate-marquee whitespace-nowrap py-2">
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
            <div className="flex animate-marquee-reverse whitespace-nowrap py-2">
              {[...logosRow2, ...logosRow2].map((logo, index) => (
                <Logo key={`r2-${index}`} name={logo} />
              ))}
            </div>
          </div>
        </div>

        {/* Sub-label / Accent */}
        <div className="pt-4 opacity-20 group cursor-default">
          <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-all duration-1000 group-hover:w-64" />
        </div>
      </div>
    </section>
  )
}
