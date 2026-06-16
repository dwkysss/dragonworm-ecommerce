"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface SiteConfig {
  aboutTitle: string;
  aboutSubtitle: string;
  aboutDescription: string;
}

export default function AboutBrand() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [config, setConfig] = useState<SiteConfig | null>(null);
  
  useEffect(() => {
    fetch("http://localhost:5000/api/config/hero")
      .then(res => res.json())
      .then(data => setConfig(data))
      .catch(err => console.error("Error fetching config:", err));
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const marqueeXReverse = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 bg-white text-black overflow-hidden relative">
      {/* Marquee Background */}
      <div className="absolute inset-0 z-0 opacity-[0.04] flex flex-col justify-between py-12 pointer-events-none overflow-hidden select-none">
        <motion.div style={{ x: marqueeX }} className="whitespace-nowrap text-[18vw] font-black uppercase leading-none tracking-tighter">
          DRAGONWORM DRAGONWORM DRAGONWORM
        </motion.div>
        <motion.div style={{ x: marqueeXReverse }} className="whitespace-nowrap text-[18vw] font-black uppercase leading-none tracking-tighter">
          STREETWEAR STREETWEAR STREETWEAR
        </motion.div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section for Brand Story */}
          <div className="relative w-full flex flex-col justify-center items-center py-10 md:py-32 min-h-[60vh] md:min-h-[80vh] mb-24">
            
            {/* Left: Model Image (Absolute overlapping the text) */}
            <div className="absolute left-[-15%] md:left-[-10%] top-1/2 -translate-y-1/2 h-[80%] md:h-[110%] w-[70%] md:w-[50%] z-20 pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full w-full relative flex items-center justify-start"
              >
                <img 
                  src="/images/dg_web_copy.png" 
                  alt="Streetwear Model" 
                  className="max-h-full w-auto object-contain object-left drop-shadow-xl"
                />
                
                {/* Gradient mask to blend the hips into the background */}
                <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
              </motion.div>
            </div>

            {/* Center/Right: Typography (Now in front of image or clearing it) */}
            <div className="w-full text-left relative z-30 pt-10">
              <Reveal>
                <h3 className="text-4xl md:text-5xl lg:text-[6.5rem] font-black uppercase tracking-tighter leading-[0.85] mb-8">
                  <div className="block ml-[30%] md:ml-[35%] lg:ml-[25%]">Forged In The</div>
                  <div className="block ml-[35%] md:ml-[42%] lg:ml-[30%]">Underground.</div>
                  <div className="block ml-[42%] md:ml-[50%] lg:ml-[38%] text-transparent bg-clip-text bg-gradient-to-br from-gray-500 to-gray-900 mt-2">
                    Engineered For
                  </div>
                  <div className="block ml-[45%] md:ml-[52%] lg:ml-[40%] text-transparent bg-clip-text bg-gradient-to-br from-gray-500 to-gray-900">
                    The
                  </div>
                  <div className="block ml-[45%] md:ml-[52%] lg:ml-[40%] text-transparent bg-clip-text bg-gradient-to-br from-gray-500 to-gray-900">
                    Streets.
                  </div>
                </h3>
              </Reveal>

              <Reveal>
                <p className="text-gray-600 text-sm md:text-xl leading-relaxed max-w-2xl font-medium pr-4 md:pr-0 ml-[45%] md:ml-[52%] lg:ml-[40%]">
                  We don't just print shirts. We craft armor for the modern streets. 
                  Every silhouette, fabric, and graphic is meticulously designed 
                  for those who dare to stand out and refuse to blend in.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Animated Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left relative z-20">
            {[
              { 
                title: "Premium Cuts", 
                desc: "Oversized, boxy fits tailored for modern movement, extreme comfort, and effortless styling." 
              },
              { 
                title: "Heavyweight Fabric", 
                desc: "100% 16oz cotton. Built to endure the concrete jungle, fading beautifully over time." 
              },
              { 
                title: "Limited Drops", 
                desc: "Once a piece is gone, it's gone. We never restock our exclusive seasonal collections." 
              }
            ].map((feature, i) => (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
                className="p-8 border border-black/10 hover:border-black/30 transition-all duration-500 bg-white/50 backdrop-blur-sm group hover:-translate-y-2 shadow-sm"
              >
                <div className="w-12 h-[2px] bg-gray-300 mb-8 transform origin-left group-hover:scale-x-150 group-hover:bg-black transition-all duration-500"></div>
                <h4 className="text-lg font-black uppercase tracking-widest mb-4 group-hover:text-black transition-colors text-gray-800">
                  {feature.title}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-700 transition-colors">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Call To Action */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-20 flex justify-center relative z-20"
          >
            <a 
              href="#products" 
              className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-black transition-all duration-200 bg-black/5 border border-black/20 hover:bg-black hover:text-white overflow-hidden"
            >
              <span className="relative z-10 uppercase tracking-widest text-sm flex items-center gap-3">
                Explore Collection
                <svg className="w-4 h-4 transform group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
