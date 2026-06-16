"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface SiteConfig {
  footerDesc: string;
  instagramUrl: string;
  facebookUrl: string;
  twitterUrl: string;
}

export default function Footer() {
  const [config, setConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/config/hero")
      .then(res => res.json())
      .then(data => setConfig(data))
      .catch(err => console.error("Error fetching config:", err));
  }, []);

  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div>
          <h3 className="text-xl font-black tracking-tighter uppercase mb-6">DRAGONWORM</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            {config?.footerDesc || "DragonWorm is a daily wear clothing brand established in Bandung, Indonesia. Providing high quality products for your daily outfit."}
          </p>
          <div className="flex gap-6">
            <a href={config?.instagramUrl || "#"} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors font-semibold text-sm">
              INSTAGRAM
            </a>
            <a href={config?.facebookUrl || "#"} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors font-semibold text-sm">
              FACEBOOK
            </a>
            <a href={config?.twitterUrl || "#"} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors font-semibold text-sm">
              TWITTER
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest mb-6 text-sm">Shop</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link href="/shop" className="hover:text-white transition-colors">New Arrivals</Link></li>
            <li><Link href="/shop?category=T-Shirt" className="hover:text-white transition-colors">T-Shirt</Link></li>
            <li><Link href="/shop?category=Sweater" className="hover:text-white transition-colors">Sweater</Link></li>
            <li><Link href="/shop?category=Outerwear" className="hover:text-white transition-colors">Outerwear</Link></li>
            <li><Link href="/shop?category=Accessories" className="hover:text-white transition-colors">Accessories</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest mb-6 text-sm">Help</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link href="/pages/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link href="/pages/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
            <li><Link href="/pages/returns" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
            <li><Link href="/pages/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest mb-6 text-sm">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
          <form className="flex flex-col gap-3">
            <input 
              suppressHydrationWarning
              type="email" 
              placeholder="Enter your email address" 
              className="bg-[#111111] border border-[#333333] text-white px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
            />
            <button 
              suppressHydrationWarning
              type="button" 
              className="bg-white text-black font-bold uppercase tracking-widest text-sm py-3 hover:bg-gray-200 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 border-t border-[#333333] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} DragonWorm. All rights reserved.
        </p>
        <div className="flex gap-4 text-gray-500 text-xs">
          <Link href="/pages/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/pages/terms" className="hover:text-white">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
