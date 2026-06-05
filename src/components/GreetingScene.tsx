"use client"

import React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function GreetingScene() {
  // We reference the image dynamically from our central placeholder library
  const heroImage = PlaceHolderImages.find(img => img.id === "morning-light") || PlaceHolderImages[0];

  return (
    <div className="flex flex-col items-center min-h-screen bg-background">
      <div className="relative w-full h-[60vh] overflow-hidden shadow-xl">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent flex items-center justify-center">
          <div className="text-white p-8 rounded-2xl backdrop-blur-md bg-black/10 border border-white/10 animate-float">
            <h1 className="text-6xl font-extrabold tracking-tighter sm:text-8xl">
              Hélo
            </h1>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col items-center justify-center flex-1 p-12 text-center max-w-3xl">
        <p className="text-xl font-light text-muted-foreground leading-relaxed">
          Step into a world of cinematic harmony where AI meets minimalist design.
        </p>
      </div>
    </div>
  )
}
