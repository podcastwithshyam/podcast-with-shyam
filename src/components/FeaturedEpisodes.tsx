"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowRight, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"

const episodes = [
  {
    id: "8l1CXNKEKBc",
    category: "HEALTHCARE",
    title: "Healthcare Transformation in India",
    guest: "Dr. Arvind Kumar",
    description: "Exploring healthcare accessibility, public awareness and community impact in ground-level India."
  },
  {
    id: "YeJPnRMY2ag",
    category: "EDUCATION",
    title: "The Future of Digital Learning",
    guest: "Prof. Sarah Singh",
    description: "Discussing the shift towards digital-first learning and its impact on remote communities."
  },
  {
    id: "RX_L5Kp8UJU",
    category: "BUSINESS",
    title: "Building Sustainable Startups",
    guest: "Rajesh Malhotra",
    description: "How entrepreneurs are creating lasting value for the next billion users through innovation."
  },
  {
    id: "tUZucOyj0rE",
    category: "LEADERSHIP",
    title: "Leading with Empathy and Purpose",
    guest: "Ananya Desai",
    description: "Exploring the intersection of empathy, purpose, and strategy in modern leadership."
  }
];

const EpisodeCard = ({ episode }: { episode: typeof episodes[0] }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col rounded-[32px] bg-white/[0.02] border border-white/[0.08] transition-all duration-500 hover:border-primary/50 hover:-translate-y-1 overflow-hidden h-full"
    >
      {/* Video Embed Container */}
      <div className="relative w-full aspect-video rounded-[24px] overflow-hidden m-2 bg-black shadow-2xl">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${episode.id}?modestbranding=1&rel=0`}
          title={episode.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          className="absolute inset-0"
        ></iframe>
      </div>

      {/* Content */}
      <div className="flex flex-col p-6 lg:p-8 space-y-4 flex-grow">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-primary text-[9px] font-black tracking-[0.25em] uppercase">
              {episode.category}
            </span>
          </div>
          
          <h3 className="text-white text-xl lg:text-2xl font-[800] tracking-tight leading-tight group-hover:text-primary transition-colors duration-300">
            {episode.title}
          </h3>
          
          <p className="text-white/40 text-[11px] font-bold tracking-[0.1em] uppercase">
            Guest: <span className="text-white/80">{episode.guest}</span>
          </p>

          <p className="text-white/40 text-sm leading-relaxed font-medium">
            {episode.description}
          </p>
        </div>

        <div className="pt-4 mt-auto">
          <a
            href={`https://youtu.be/${episode.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-white text-[11px] font-black tracking-[0.2em] uppercase group/btn transition-all"
          >
            <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center group-hover/btn:bg-[#FF0000] transition-colors">
              <Youtube className="w-4 h-4 text-white" />
            </div>
            <span>Watch On YouTube</span>
            <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export function FeaturedEpisodes() {
  const youtubeUrl = "https://www.youtube.com/@podcastwithshyam7";

  return (
    <section id="episodes" className="relative w-full bg-transparent py-20 lg:py-32 px-8 md:px-16 lg:px-24 border-t border-white/5 overflow-hidden">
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
              Watch insightful conversations with experts, leaders and changemakers creating impact across communities.
            </p>
          </div>
        </div>

        {/* 2x2 Grid Desktop, Stack Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {episodes.map((ep) => (
            <EpisodeCard key={ep.id} episode={ep} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="pt-16 flex flex-col items-center text-center space-y-10">
          <div className="h-[1px] w-full bg-white/5 max-w-screen-xl" />
          
          <h4 className="text-white text-xl md:text-2xl font-[800] tracking-tight uppercase max-w-2xl">
            Discover More Conversations That Inform, Inspire and Create Impact.
          </h4>

          <a href={youtubeUrl} target="_blank" rel="noopener noreferrer">
            <Button 
              variant="outline"
              size="lg"
              className="border-white/10 hover:border-primary/50 text-white bg-transparent rounded-full px-10 h-14 text-[12px] font-black uppercase tracking-[0.2em] transition-all group"
            >
              View All Episodes
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
        </div>

      </div>
    </section>
  )
}
