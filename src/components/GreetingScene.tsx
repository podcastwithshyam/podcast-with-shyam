
"use client"

import React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function GreetingScene() {
  // Pull the updated hero image reference from the placeholder library
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-main") || PlaceHolderImages[0];

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Image
        src={heroImage.imageUrl}
        alt={heroImage.description}
        fill
        className="object-cover"
        priority
        unoptimized={heroImage.imageUrl.startsWith('/')}
        data-ai-hint={heroImage.imageHint}
      />
    </div>
  )
}
