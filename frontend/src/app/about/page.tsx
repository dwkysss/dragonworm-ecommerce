"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useEffect, useState } from "react";

export default function AboutPage() {
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/config/hero")
      .then(res => res.json())
      .then(data => setConfig(data))
      .catch(err => console.error("Error fetching config:", err));
  }, []);

  return (
    <div className="min-h-screen bg-white text-black pt-24">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-32">
        <Reveal>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-8">
            {config?.aboutPageTitle?.split('\\n').map((line: string, i: number) => <span key={i}>{line}<br /></span>) || <><span key="1">The</span><br /><span key="2">Underground</span><br /><span key="3">Movement.</span></>}
          </h1>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          <Reveal delay={0.2}>
            <p className="text-xl md:text-2xl font-medium leading-relaxed text-gray-800">
              {config?.aboutPageStory1 || "Born from the concrete streets, DragonWorm is more than just clothing. It's a statement of raw authenticity and unapologetic self-expression."}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="text-gray-500 leading-relaxed space-y-6">
              {(config?.aboutPageStory2 || "Founded in 2024, our mission has been simple: to bridge the gap between high-end fashion and gritty street culture. We believe that what you wear is the ultimate form of rebellion.\\n\\nEvery piece is meticulously designed with a focus on uncompromising quality, structural integrity, and bold aesthetics. We don't follow trends; we create our own wave.").split('\\n\\n').map((paragraph: string, i: number) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visual Break */}
      <section className="w-full h-[60vh] md:h-[80vh] relative overflow-hidden bg-black my-12">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src={config?.aboutPageImgUrl || "https://images.unsplash.com/photo-1511556820780-d912e42b4980?auto=format&fit=crop&q=80"} 
          alt="Streetwear Culture" 
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <Reveal>
            <h2 className="text-white text-4xl md:text-7xl font-black uppercase tracking-tighter mix-blend-overlay text-center px-4">
              {config?.aboutPageImgText || "No Compromise."}
            </h2>
          </Reveal>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <Reveal delay={0.1}>
            <div>
              <h3 className="text-xl font-black uppercase tracking-widest mb-4">{config?.aboutPagePhil1Title || "01. Quality"}</h3>
              <p className="text-gray-600">{config?.aboutPagePhil1Desc || "Heavyweight fabrics and reinforced stitching. Our garments are built to withstand the test of time and the harshness of the streets."}</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div>
              <h3 className="text-xl font-black uppercase tracking-widest mb-4">{config?.aboutPagePhil2Title || "02. Design"}</h3>
              <p className="text-gray-600">{config?.aboutPagePhil2Desc || "Minimalist approach with maximum impact. We let the silhouette and the attitude speak louder than overly complex graphics."}</p>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div>
              <h3 className="text-xl font-black uppercase tracking-widest mb-4">{config?.aboutPagePhil3Title || "03. Culture"}</h3>
              <p className="text-gray-600">{config?.aboutPagePhil3Desc || "Deeply rooted in underground music, skate, and graffiti culture. DragonWorm is a reflection of the creative minds shaping tomorrow."}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
