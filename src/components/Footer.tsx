"use client"

import React from "react"
import { motion } from "framer-motion"
import { Youtube, Instagram, Facebook, Linkedin, MapPin, Mail, Phone, ArrowUpRight } from "lucide-react"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Episodes", href: "#episodes" },
  { name: "Categories", href: "#categories" },
  { name: "Meet The Host", href: "#host" },
  { name: "Contact", href: "#contact" }
];

const topicLinks = [
  "Healthcare",
  "Education",
  "Entrepreneurship",
  "Leadership",
  "Public Policy",
  "Community Development",
  "Personal Growth",
  "Success Stories"
];

const socialLinks = [
  { icon: <Youtube className="w-5 h-5" />, href: "#", label: "YouTube" },
  { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
  { icon: <Facebook className="w-5 h-5" />, href: "#", label: "Facebook" },
  { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" }
];

export function Footer() {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer id="contact" className="relative w-full bg-[#050505] border-t border-white/10 pt-24 pb-12 px-8 md:px-16 lg:px-24 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        
        {/* Main Footer Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-24 mb-24"
        >
          
          {/* Column 1: Brand Area */}
          <motion.div variants={itemVariants} className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <h3 className="text-white text-xl font-black tracking-[0.2em] uppercase">
                PODCAST WITH SHYAM
              </h3>
              <div className="space-y-1">
                <p className="text-[#0057FF] text-[10px] font-black tracking-[0.3em] uppercase">
                  Real Stories • Meaningful Conversations • Lasting Impact
                </p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed font-medium max-w-sm">
              An independent conversation platform bringing together experts, educators, entrepreneurs, leaders and changemakers to share knowledge that informs, inspires and creates impact.
            </p>
            <div className="flex items-center gap-6">
              {socialLinks.map((social, idx) => (
                <a 
                  key={idx}
                  href={social.href}
                  className="text-white/30 hover:text-[#0057FF] transition-all duration-300 transform hover:scale-110"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Navigation */}
          <motion.div variants={itemVariants} className="lg:col-span-2 space-y-8">
            <h4 className="text-white text-[11px] font-black tracking-[0.4em] uppercase opacity-40">
              NAVIGATION
            </h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm font-medium transition-all duration-300 flex items-center group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 ml-2 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Topics */}
          <motion.div variants={itemVariants} className="lg:col-span-3 space-y-8">
            <h4 className="text-white text-[11px] font-black tracking-[0.4em] uppercase opacity-40">
              EXPLORE TOPICS
            </h4>
            <div className="grid grid-cols-1 gap-4">
              {topicLinks.map((topic) => (
                <a 
                  key={topic}
                  href="#"
                  className="text-white/60 hover:text-white text-sm font-medium transition-all duration-300"
                >
                  {topic}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 4: Contact */}
          <motion.div variants={itemVariants} className="lg:col-span-3 space-y-8">
            <h4 className="text-white text-[11px] font-black tracking-[0.4em] uppercase opacity-40">
              GET IN TOUCH
            </h4>
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="text-white text-sm font-bold uppercase tracking-widest">SHYAM</p>
                <p className="text-white/30 text-[9px] font-bold tracking-[0.2em] uppercase">Founder & Host</p>
              </div>
              
              <div className="space-y-4">
                <a href="mailto:tshyam431@gmail.com" className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/30 group-hover:border-[#0057FF] group-hover:text-[#0057FF] transition-all">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-white/60 group-hover:text-white text-sm font-medium transition-colors">
                    tshyam431@gmail.com
                  </span>
                </a>
                
                <a href="tel:+919720576118" className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/30 group-hover:border-[#0057FF] group-hover:text-[#0057FF] transition-all">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-white/60 group-hover:text-white text-sm font-medium transition-colors">
                    +91 97205 76118
                  </span>
                </a>

                <div className="flex items-start gap-3 group">
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/30 group-hover:border-[#0057FF] group-hover:text-[#0057FF] transition-all mt-1">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-white/60 text-sm font-medium leading-relaxed">
                    Jaswant Nagar, Etawah,<br />Uttar Pradesh, India
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-white/5 mb-16" />

        {/* Brand Statement */}
        <div className="flex flex-col items-center text-center space-y-6 mb-16">
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-12 h-[1px] bg-[#0057FF] mb-8" 
          />
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-white/20 text-4xl md:text-6xl lg:text-7xl font-[900] tracking-[-0.04em] leading-none uppercase"
          >
            WHERE VOICES <br /> CREATE CHANGE.
          </motion.h2>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-8 border-t border-white/5">
          <p className="text-white/20 text-[10px] font-bold tracking-[0.2em] uppercase">
            © 2026 PODCAST WITH SHYAM. ALL RIGHTS RESERVED.
          </p>
          
          <div className="flex items-center gap-8">
            <a href="#" className="text-white/20 hover:text-white text-[10px] font-bold tracking-[0.2em] uppercase transition-colors">
              PRIVACY POLICY
            </a>
            <a href="#" className="text-white/20 hover:text-white text-[10px] font-bold tracking-[0.2em] uppercase transition-colors">
              TERMS OF USE
            </a>
            <a href="https://www.youtube.com/@podcastwithshyam" target="_blank" rel="noopener noreferrer" className="text-[#0057FF] hover:text-[#0057FF]/80 text-[10px] font-bold tracking-[0.2em] uppercase transition-colors">
              YOUTUBE CHANNEL
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}
