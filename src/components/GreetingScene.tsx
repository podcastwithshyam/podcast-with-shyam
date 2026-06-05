"use client"

import React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function GreetingScene() {
  // Reference a specific ID from the dynamic library for easy future updates
  // You can change the 'imageUrl' in placeholder-images.json to your .png file path
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-main") || PlaceHolderImages[0];

  return (
    <div className="flex flex-col items-center min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative w-full h-[75vh] overflow-hidden shadow-2xl">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover transition-transform duration-1000 hover:scale-105"
          priority
          data-ai-hint={heroImage.imageHint}
        />
        {/* Subtle cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background/90" />
        
        {/* Minimal Hero Content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-float">
            <h1 className="text-8xl font-black text-white tracking-tighter sm:text-[12rem] drop-shadow-2xl">
              Hélo
            </h1>
          </div>
        </div>
      </div>
      
      {/* Dynamic Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-12 max-w-2xl text-center space-y-6">
        <div className="w-16 h-[1px] bg-primary/50" />
        <p className="text-xl text-muted-foreground font-light tracking-wide leading-relaxed">
          A minimalist canvas where cinematic aesthetics meet intelligent interaction.
        </p>
        <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold opacity-70">
          Powered by Genkit
        </span>
      </div>
    </div>
  )
}