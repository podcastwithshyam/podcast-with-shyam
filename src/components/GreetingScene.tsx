"use client"

import React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function GreetingScene() {
  // Reference a specific ID from the dynamic library for easy future updates
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-main") || PlaceHolderImages[0];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      <Image
        src={heroImage.imageUrl}
        alt={heroImage.description}
        fill
        className="object-cover"
        priority
        data-ai-hint={heroImage.imageHint}
      />
      {/* Subtle overlay for visual depth */}
      <div className="absolute inset-0 bg-black/5" />
    </div>
  )
}
