"use client";

import { useEffect, useState } from "react";
import HeroBanner from "@/components/home/HeroBanner";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import ProductCard from "@/components/products/ProductCard";
import Link from "next/link";
import { Product } from "@/store/cartStore";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, FadeIn } from "@/components/ui/Reveal";
import ProductSkeleton from "@/components/ui/ProductSkeleton";

import AboutBrand from "@/components/home/AboutBrand";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setProducts([]);
        setLoading(false);
      });
  }, []);

  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

  const newestProducts = [...products].sort((a, b) => {
    const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return timeB - timeA;
  }).slice(0, 8);

  const filteredDrops = activeCategory === "All" 
    ? newestProducts 
    : newestProducts.filter(p => p.category === activeCategory);

  const bestSellers = [...products].sort((a, b) => {
    const priceA = a.discountPrice ?? a.price;
    const priceB = b.discountPrice ?? b.price;
    return priceA - priceB;
  }).slice(0, 8);

  return (
    <div className="min-h-screen">
      <HeroBanner />
      <FeaturedCategories />
      <AboutBrand />

      <section id="products" className="py-24 px-4 bg-white text-black">
        <div className="container mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-gray-200 pb-8">
              <div>
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-4">Latest <br/> Drops.</h2>
                <p className="text-gray-500 max-w-md">Our 8 newest arrivals. Designed for comfort, styled for the streets.</p>
              </div>
              
              {/* Category Filter */}
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide w-full md:w-auto">
                {categories.map(cat => (
                  <button
                    key={cat}
                    suppressHydrationWarning
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-4 py-2 font-bold uppercase tracking-widest text-xs transition-colors rounded-full border ${
                      activeCategory === cat 
                        ? "bg-black text-white border-black" 
                        : "bg-transparent text-gray-500 border-gray-200 hover:border-black hover:text-black"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <ProductSkeleton key={n} />
              ))}
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
              <AnimatePresence>
                {filteredDrops.map((product, idx) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={product.id}
                  >
                    <FadeIn delay={idx * 0.1}>
                      <ProductCard product={product} />
                    </FadeIn>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {filteredDrops.length === 0 && !loading && (
            <div className="text-center py-24 text-gray-500">
              No products found in this category.
            </div>
          )}
          <div className="mt-16 text-center">
            <Link href="/shop" className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-bold uppercase tracking-widest text-sm hover:bg-gray-800 transition-colors">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-24 px-4 bg-gray-50 text-black overflow-hidden">
        <div className="container mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-gray-200 pb-8">
              <div>
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-4">Best <br/> Sellers.</h2>
                <p className="text-gray-500 max-w-md">The pieces everyone is talking about. Grab them before they're gone.</p>
              </div>
            </div>
          </Reveal>

          {loading ? (
            <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="min-w-[280px] md:min-w-[320px]">
                  <ProductSkeleton />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
              {bestSellers.map((product, idx) => (
                <motion.div 
                  key={product.id}
                  className="min-w-[280px] md:min-w-[320px] snap-center"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
