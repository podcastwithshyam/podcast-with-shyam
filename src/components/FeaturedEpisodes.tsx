
"use client"

import React from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Play, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const episodes = [
  {
    id: "ep-1",
    category: "HEALTHCARE",
    title: "How Healthcare Can Transform Rural Communities",
    guest: "Dr. Arvind Kumar",
    description: "Exploring healthcare accessibility, public awareness and community impact in ground-level India.",
    imageId: "episode-1",
    featured: true
  },
  {
    id: "ep-2",
    category: "EDUCATION",
    title: "The Future of Digital Learning in Remote India",
    guest: "Prof. Sarah Singh",
    imageId: "episode-2",
    featured: false
  },
  {
    id: "ep-3",
    category: "BUSINESS",
    title: "Building Sustainable Startups for the Next Billion",
    guest: "Rajesh Malhotra",
    imageId: "episode-3",
    featured: false
  },
  {
    id: "ep-4",
    category: "LEADERSHIP",
    title: "Leading with Empathy and Purpose in Crises",
    guest: "Ananya Desai",
    imageId: "episode-4",
    featured: false
  },
  {
    id: "ep-5",
    category: "GOVERNANCE",
    title: "Policy Making for a Digital-First India",
    guest: "Amitabh Kant",
    imageId: "episode-5",
    featured: false
  }
];

const EpisodeCard = ({ episode, isLarge = false }: { episode: any, isLarge?: boolean }) => {
  const imageData = PlaceHolderImages.find(img => img.id === episode.imageId) || PlaceHolderImages[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`group relative overflow-hidden rounded-2xl bg-[#080808] border border-white/5 transition-all duration-500 hover:border-primary/20 ${isLarge ? 'h-full flex flex-col' : 'aspect-[16/10]'}`}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={imageData.imageUrl}
          alt={episode.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          data-ai-hint={imageData.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col h-full p-6 lg:p-8 justify-end space-y-4">
        <div className="space-y-3">
          {isLarge && (
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
              <span className="text-primary text-[10px] font-black tracking-[0.2em] uppercase">
                FEATURED EPISODE
              </span>
            </div>
          )}
          
          <Badge variant="outline" className="border-white/10 bg-black/40 text-[9px] font-bold tracking-widest text-white/70 py-1 px-3">
            {episode.category}
          </Badge>

          <h3 className={`${isLarge ? 'text-2xl lg:text-4xl' : 'text-lg lg:text-xl'} text-white font-[800] tracking-tight leading-tight group-hover:text-primary transition-colors duration-300`}>
            {episode.title}
          </h3>
          
          <p className="text-white/40 text-[11px] lg:text-[12px] font-bold tracking-[0.1em] uppercase">
            Guest: <span className="text-white/80">{episode.guest}</span>
          </p>

          {isLarge && episode.description && (
            <p className="text-white/50 text-sm lg:text-base font-medium max-w-lg leading-relaxed hidden md:block">
              {episode.description}
            </p>
          )}
        </div>

        <div className="pt-2">
          <button className="flex items-center gap-2 text-white text-[11px] font-black tracking-[0.2em] uppercase group/btn transition-all">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover/btn:bg-primary transition-colors">
              <Play className="w-3 h-3 fill-white text-white ml-0.5" />
            </div>
            <span>Watch Episode</span>
            <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export function FeaturedEpisodes() {
  const featured = episodes.find(e => e.featured);
  const others = episodes.filter(e => !e.featured);

  return (
    <section className="relative w-full bg-[#050505] py-20 lg:py-32 px-8 md:px-16 lg:px-24 border-t border-white/5 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="flex flex-col space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-primary" />
            <span className="text-primary text-[10px] font-bold tracking-[0.4em] uppercase">
              LATEST CONVERSATIONS
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <h2 className="text-white text-4xl lg:text-7xl font-[900] tracking-[-0.04em] leading-[1] uppercase">
              FEATURED <br />
              EPISODES<span className="text-primary">.</span>
            </h2>
            <p className="text-white/40 text-base lg:text-lg font-medium max-w-lg leading-relaxed">
              Explore insightful conversations with experts, leaders, educators, entrepreneurs and changemakers creating impact across communities.
            </p>
          </div>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Large Left Card */}
          <div className="lg:col-span-7 xl:col-span-8 min-h-[500px]">
            {featured && <EpisodeCard episode={featured} isLarge />}
          </div>

          {/* Smaller Right Cards */}
          <div className="lg:col-span-5 xl:col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
            {others.map((ep) => (
              <EpisodeCard key={ep.id} episode={ep} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="pt-8 flex flex-col items-center text-center space-y-10">
          <div className="h-[1px] w-full bg-white/5 max-w-screen-xl" />
          
          <h4 className="text-white text-xl md:text-2xl font-[800] tracking-tight uppercase max-w-2xl">
            Discover More Conversations That Inform, Inspire and Create Impact.
          </h4>

          <Button 
            variant="outline"
            size="lg"
            className="border-white/10 hover:border-primary/50 text-white bg-transparent rounded-full px-10 h-14 text-[12px] font-black uppercase tracking-[0.2em] transition-all group"
          >
            View All Episodes
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

      </div>
    </section>
  )
}
