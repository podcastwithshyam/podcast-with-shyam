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
    <section className="relative w-full py-40 lg:py-80 bg-white overflow-hidden border-b border-black/5 isolation-isolate">
      {/* 
        Background Layer: The moving images. 
        These are full-height and width, running continuously.
      */}
      <div className="absolute inset-0 z-0">
        <div 
          className="flex w-fit h-full animate-marquee-reverse whitespace-nowrap"
          style={{ animationDuration: '300s' }}
        >
          {[...images, ...images, ...images, ...images].map((src, index) => (
            <div 
              key={index} 
              className="relative h-full aspect-[16/9] inline-block"
            >
              <Image
                src={src}
                alt={`Podcast Slide ${index + 1}`}
                fill
                className="object-cover"
                priority={index < 3}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 
        The Masking Overlay:
        - bg-white: The solid background that hides the images.
        - mix-blend-screen: This blend mode treats White as opaque (hides backdrop) 
          and Black as transparent (reveals backdrop).
      */}
      <div className="absolute inset-0 z-10 bg-white flex flex-col items-center justify-center space-y-20 mix-blend-screen pointer-events-none select-none">
        
        {/* Subtle Section Label */}
        <div className="flex items-center gap-4 px-6">
          <div className="h-[1.5px] w-12 bg-black" />
          <span className="text-black text-[12px] font-black tracking-[0.5em] uppercase">
            S H O W C A S E
          </span>
          <div className="h-[1.5px] w-12 bg-black" />
        </div>

        {/* Giant Masked Text - Scaled up with increased word spacing */}
        <h1 className="text-black text-[18vw] md:text-[16vw] lg:text-[15vw] font-[900] tracking-[-0.04em] leading-[0.85] uppercase text-center whitespace-nowrap md:whitespace-normal">
          PODCAST <br className="md:hidden" /> &nbsp; WITH &nbsp; SHYAM
        </h1>

        {/* Decorative Divider */}
        <div className="pt-16">
          <div className="h-[2px] w-80 bg-black" />
        </div>
      </div>

      {/* Premium Gradient Fades for the edges */}
      <div className="absolute inset-y-0 left-0 w-64 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-64 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />
    </section>
  );
}
