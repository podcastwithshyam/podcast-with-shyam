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
    <section className="relative w-full py-60 lg:py-[32rem] bg-white overflow-hidden border-b border-black/5 isolation-isolate">
      {/* 
        Background Layer: The moving images. 
        Now sliding Right to Left (animate-marquee).
      */}
      <div className="absolute inset-0 z-0">
        <div 
          className="flex w-fit h-full animate-marquee whitespace-nowrap"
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
        
        {/* 
          Light Black Overlay: 
          Dims the images slightly to make the transparent text mask pop more.
        */}
        <div className="absolute inset-0 bg-black/15 z-[1]" />
      </div>

      {/* 
        The Masking Overlay:
        - bg-white: The solid background that hides the images.
        - mix-blend-screen: This blend mode treats White as opaque (hides backdrop) 
          and Black as transparent (reveals backdrop).
      */}
      <div className="absolute inset-0 z-10 bg-white flex flex-col items-center justify-center space-y-16 lg:space-y-24 mix-blend-screen pointer-events-none select-none">
        
        {/* Subtle Section Label */}
        <div className="flex items-center gap-4 px-6">
          <div className="h-[1.5px] w-12 bg-black" />
          <span className="text-black text-[12px] font-black tracking-[0.5em] uppercase">
            S H O W C A S E
          </span>
          <div className="h-[1.5px] w-12 bg-black" />
        </div>

        {/* Giant Masked Text - Vertical Stack (3 lines) */}
        <h1 className="text-black text-[18vw] md:text-[22vw] lg:text-[20vw] font-[900] tracking-[-0.04em] leading-[0.8] uppercase text-center flex flex-col items-center">
          <span>PODCAST</span>
          <span>WITH</span>
          <span>SHYAM</span>
        </h1>

        {/* Decorative Divider */}
        <div className="pt-8">
          <div className="h-[2px] w-40 lg:w-80 bg-black" />
        </div>
      </div>

      {/* Premium Gradient Fades for the edges */}
      <div className="absolute inset-y-0 left-0 w-64 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-64 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />
    </section>
  );
}
