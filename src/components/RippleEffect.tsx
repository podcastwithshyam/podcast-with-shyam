"use client"

import React, { useState, useCallback } from "react"
import { cn } from "@/lib/utils"

interface Ripple {
  x: number
  y: number
  id: number
}

export const RippleEffect = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const [ripples, setRipples] = useState<Ripple[]>([])

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()

    setRipples((prev) => [...prev, { x, y, id }])
    
    // Haptic feedback
    if ("vibrate" in navigator) {
      navigator.vibrate(10)
    }

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 800)
  }, [])

  return (
    <div
      onClick={handleClick}
      className={cn("relative overflow-hidden cursor-pointer", className)}
    >
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute bg-accent/20 rounded-full pointer-events-none animate-ripple"
          style={{
            width: 100,
            height: 100,
            left: ripple.x - 50,
            top: ripple.y - 50,
          }}
        />
      ))}
    </div>
  )
}