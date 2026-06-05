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
    <section className="relative w-full py-32 lg:py-72 bg-white overflow-hidden border-b border-black/5 isolation-isolate">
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
      <div className="absolute inset-0 z-10 bg-white flex flex-col items-center justify-center space-y-16 mix-blend-screen pointer-events-none select-none">
        
        {/* Subtle Section Label */}
        <div className="flex items-center gap-4 px-6">
          <div className="h-[1.5px] w-8 bg-black" />
          <span className="text-black text-[11px] font-black tracking-[0.5em] uppercase">
            S H O W C A S E
          </span>
          <div className="h-[1.5px] w-8 bg-black" />
        </div>

        {/* Giant Masked Text - Enhanced for high visibility */}
        <h1 className="text-black text-[15vw] md:text-[12vw] lg:text-[11vw] font-[900] tracking-[-0.06em] leading-[0.8] uppercase text-center">
          PODCAST <br className="md:hidden" /> WITH SHYAM
        </h1>

        {/* Decorative Divider */}
        <div className="pt-12">
          <div className="h-[1.5px] w-64 bg-black" />
        </div>
      </div>

      {/* Premium Gradient Fades for the edges */}
      <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />
    </section>
  );
}
