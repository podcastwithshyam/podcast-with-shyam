'use client';

import React from 'react';
import Image from 'next/image';

const images = [
  '/sliders/%231.png',
  '/sliders/%232.png',
  '/sliders/%233.png',
  '/sliders/%234.png',
  '/sliders/%235.png',
];

export function ShowcaseSection() {
  return (
    <section className="relative w-full py-16 lg:py-24 bg-white overflow-hidden border-b border-black/5">
      <div className="flex flex-col items-center justify-center space-y-12">
        
        {/* Subtle Section Label */}
        <div className="flex items-center gap-4 px-6">
          <div className="h-[1px] w-6 bg-black/10" />
          <span className="text-black/30 text-[10px] font-bold tracking-[0.4em] uppercase">
            S H O W C A S E
          </span>
          <div className="h-[1px] w-6 bg-black/10" />
        </div>

        {/* Continuous Image Marquee - Moving to the Right */}
        <div className="relative w-full overflow-hidden group">
          {/* Gradient Edge Masks for Premium Feel */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Marquee Track - Speed set to 300s for an extremely slow crawl */}
          <div 
            className="flex w-fit animate-marquee-reverse whitespace-nowrap hover:[animation-play-state:paused] transition-all duration-500"
            style={{ animationDuration: '300s' }}
          >
            {/* Triple the images for seamless loop at very slow speeds */}
            {[...images, ...images, ...images].map((src, index) => (
              <div 
                key={index} 
                className="inline-block px-4 lg:px-6"
              >
                <div className="relative w-[300px] md:w-[450px] lg:w-[600px] aspect-[16/9] overflow-hidden rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] transition-transform duration-700 hover:scale-[1.02]">
                  <Image
                    src={src}
                    alt={`Podcast Slide ${index + 1}`}
                    fill
                    className="object-cover"
                    priority={index < 3}
                  />
                  {/* Subtle Glass Overlay on hover */}
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Divider */}
        <div className="pt-8 opacity-10">
          <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-black to-transparent" />
        </div>

      </div>
    </section>
  );
}
