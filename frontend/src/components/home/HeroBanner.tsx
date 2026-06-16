"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface HeroConfig {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  imageUrl: string;
}

export default function HeroBanner() {
  const [config, setConfig] = useState<HeroConfig | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/config/hero")
      .then(res => res.json())
      .then(data => setConfig(data))
      .catch(err => console.error("Error fetching hero config:", err));
  }, []);

  const titleLines = config ? config.title.split('\n') : ["Define", "Your Street."];

  return (
    <div className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Image with Parallax Effect */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-50"
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <img 
          src={config?.imageUrl || "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2400&auto=format&fit=crop"} 
          alt="Hero background" 
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
      </motion.div>

      {/* Content */}
      <div className="container relative z-10 px-4 text-center mt-20">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="uppercase tracking-[0.3em] text-sm md:text-base mb-6 text-gray-300 font-bold"
        >
          {config?.subtitle || "New Collection 2026"}
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-9xl font-black uppercase tracking-tighter mb-8 leading-none"
        >
          {config ? (
            titleLines.map((line, idx) => (
              <span key={idx}>
                {idx === titleLines.length - 1 ? (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">{line}</span>
                ) : (
                  <>{line}<br className="hidden md:block"/></>
                )}
              </span>
            ))
          ) : (
            <>Define <br className="hidden md:block"/> Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">Street</span>.</>
          )}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Link 
            href={config?.buttonLink || "/shop"} 
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-gray-200 hover:scale-105 transition-all duration-300 rounded-sm"
          >
            {config?.buttonText || "Shop Now"} <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-[1px] h-16 bg-white/30">
          <div className="w-full h-1/2 bg-white"></div>
        </div>
      </motion.div>
    </div>
  );
}
