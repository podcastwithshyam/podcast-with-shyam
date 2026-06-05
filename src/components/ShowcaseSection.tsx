'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
  '/sliders/%231.png',
  '/sliders/%232.png',
  '/sliders/%233.png',
  '/sliders/%234.png',
  '/sliders/%235.png',
];

export function ShowcaseSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full py-16 lg:py-32 bg-white overflow-hidden border-b border-black/5">
      <div className="flex flex-col items-center justify-center space-y-12">
        
        {/* Subtle Section Label */}
        <div className="flex items-center gap-4 px-6 relative z-10">
          <div className="h-[1px] w-6 bg-black/10" />
          <span className="text-black/30 text-[10px] font-bold tracking-[0.4em] uppercase">
            S H O W C A S E
          </span>
          <div className="h-[1px] w-6 bg-black/10" />
        </div>

        {/* Text Overlay with Masked Images */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none px-4">
          <AnimatePresence mode="wait">
            <motion.h1
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="text-transparent bg-clip-text text-[14vw] md:text-[11vw] lg:text-[12vw] font-[900] tracking-[-0.05em] leading-[0.85] uppercase text-center transition-all duration-1000 select-none"
              style={{ 
                backgroundImage: `url("${images[currentImageIndex]}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                WebkitBackgroundClip: 'text',
                fontWeight: 900
              }}
            >
              PODCAST <br className="md:hidden" /> WITH SHYAM
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Continuous Image Marquee - Moving slowly to the Right */}
        <div className="relative w-full overflow-hidden group opacity-10">
          {/* Gradient Edge Masks for Premium Feel */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Marquee Track - Extremely slow crawl */}
          <div 
            className="flex w-fit animate-marquee-reverse whitespace-nowrap hover:[animation-play-state:paused] transition-all duration-500"
            style={{ animationDuration: '300s' }}
          >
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
