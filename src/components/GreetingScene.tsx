
"use client"

import React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Button } from "@/components/ui/button"

export function GreetingScene() {
  // Pull the updated hero image reference from the placeholder library
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-main") || PlaceHolderImages[0];

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center bg-black">
      {/* Background Image Wrapper */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover opacity-70 md:opacity-85"
          priority
          unoptimized={heroImage.imageUrl.startsWith('/')}
          data-ai-hint={heroImage.imageHint}
        />
        {/* Cinematic Gradient Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full px-6 md:px-16 lg:px-24 xl:px-32">
        <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-left-12 duration-1000 ease-out">
          
          {/* Main Headline */}
          <h1 className="text-white text-6xl md:text-8xl lg:text-9xl font-extrabold leading-[0.95] tracking-tighter">
            Science-based <br />
            tools for <br />
            everyday life.
          </h1>
          
          {/* Subtext */}
          <p className="text-white text-xl md:text-2xl lg:text-3xl font-medium tracking-tight opacity-90">
            New Huberman Lab episodes every Monday and Thursday.
          </p>

          {/* Action Button */}
          <div className="pt-4">
            <Button 
              size="lg"
              className="bg-[#00a3e0] hover:bg-[#008cc2] text-white rounded-full px-10 py-8 text-xl md:text-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-2xl border-none"
            >
              Explore Podcast
            </Button>
          </div>
          
        </div>
      </div>
    </div>
  )
}
