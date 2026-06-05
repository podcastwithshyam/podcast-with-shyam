'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  '/sliders/#1.png',
  '/sliders/#2.png',
  '/sliders/#3.png',
  '/sliders/#4.png',
  '/sliders/#5.png',
];

export function ShowcaseSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen bg-white overflow-hidden flex flex-col items-center justify-center py-20">
      
      {/* Background Slideshow - Subtle cinematic presence */}
      <div className="absolute inset-0 z-0 opacity-[0.03]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <motion.div 
              animate={{ scale: [1, 1.05] }}
              transition={{ duration: 5, ease: "linear" }}
              className="w-full h-full bg-cover bg-center"
              style={{ 
                backgroundImage: `url('${slides[currentIndex]}')`,
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Main Heading Container */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 w-full max-w-screen-2xl">
        <div className="relative w-full select-none">
          {/* Main Heading: Now with Masked Image Effect */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-transparent bg-clip-text bg-cover bg-center text-[14vw] md:text-[11vw] lg:text-[12vw] font-[900] tracking-[-0.05em] leading-[0.85] uppercase text-center transition-all duration-1000 select-none"
            style={{ 
              backgroundImage: `url('${slides[currentIndex]}')`,
              WebkitBackgroundClip: 'text',
            }}
          >
            PODCAST <br />
            WITH SHYAM
          </motion.h1>
          
          {/* Subtle depth layer */}
          <div className="absolute inset-0 -z-10 text-[14vw] md:text-[11vw] lg:text-[12vw] font-[900] tracking-[-0.05em] leading-[0.85] uppercase text-center text-black/5 blur-[4px]">
            PODCAST <br />
            WITH SHYAM
          </div>
        </div>
      </div>

      {/* Decorative Side Element */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-20 hidden md:block">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      </div>

    </section>
  );
}
