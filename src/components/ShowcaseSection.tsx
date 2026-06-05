'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Headphones, ExternalLink } from 'lucide-react';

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
    <section className="relative w-full h-screen bg-white overflow-hidden flex flex-col items-center justify-center pt-20">
      
      {/* Background Slideshow - Subtle cinematic presence (very low opacity like reference) */}
      <div className="absolute inset-0 z-0 opacity-[0.04]">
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

      {/* Top Branding Area (Matching TRS style) */}
      <div className="absolute top-16 flex flex-col items-center gap-1 z-30">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-1">
             <Headphones className="w-16 h-16 text-[#333] stroke-[1.5]" />
             {/* The subtle inner face detail from reference */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3 flex gap-1.5 opacity-80">
               <div className="w-1 h-1 rounded-full bg-[#333]" />
               <div className="w-1 h-1 rounded-full bg-[#333]" />
             </div>
          </div>
          <span className="text-[#333] text-xl font-[900] tracking-tight uppercase leading-none">
            SHYAM
          </span>
        </motion.div>
      </div>

      {/* Main Heading Container */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 w-full max-w-screen-2xl">
        <div className="relative w-full select-none">
          {/* Main Heading: Masked Image Effect */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-transparent bg-clip-text bg-cover bg-center text-[13vw] md:text-[10vw] lg:text-[11vw] font-[900] tracking-[-0.05em] leading-[0.82] uppercase text-center transition-all duration-1000 select-none pb-4"
            style={{ 
              backgroundImage: `url('${slides[currentIndex]}')`,
              WebkitBackgroundClip: 'text',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            PODCAST <br />
            WITH SHYAM
          </motion.h1>
          
          {/* Subtle depth layer shadow */}
          <div className="absolute inset-0 -z-10 text-[13vw] md:text-[10vw] lg:text-[11vw] font-[900] tracking-[-0.05em] leading-[0.82] uppercase text-center text-black/[0.03] blur-[2px] pb-4">
            PODCAST <br />
            WITH SHYAM
          </div>
        </div>
      </div>

      {/* External Link Decor (Right edge like reference) */}
      <div className="absolute right-8 top-1/3 opacity-30 hidden md:block hover:opacity-100 transition-opacity cursor-pointer">
        <ExternalLink className="w-5 h-5 text-black" />
      </div>

    </section>
  );
}
