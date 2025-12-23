"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { jewels, type Jewel } from "@/constants/jewels";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] },
};

export default function Portfolio() {
  const [selectedJewel, setSelectedJewel] = useState<Jewel | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(jewels.map((j) => j.category || "Autres")))];

  const filteredJewels = filter === "all" 
    ? jewels 
    : jewels.filter((j) => (j.category || "Autres") === filter);

  return (
    <div className="min-h-screen py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Hero Section */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.div
            variants={fadeInUp}
            className="inline-block mb-4 sm:mb-6"
          >
            <span className="text-gold text-4xl sm:text-5xl md:text-6xl font-display" aria-hidden="true">✦</span>
          </motion.div>
          <motion.h1
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold text-charcoal mb-4 sm:mb-6"
          >
            <span className="text-gradient-gold">Portfolio</span>
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="text-lg sm:text-xl md:text-2xl text-charcoal/70 max-w-3xl mx-auto leading-relaxed px-4"
          >
            Découvrez nos créations et restaurations, témoignages de notre savoir-faire artisanal
          </motion.p>
        </motion.div>

        {/* Filter Buttons - Améliorés */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 sm:mb-16"
          role="tablist"
          aria-label="Filtres de catégories"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              role="tab"
              aria-selected={filter === category}
              aria-controls={`category-${category}`}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 focus-visible-ring text-sm sm:text-base ${
                filter === category
                  ? "bg-gold text-charcoal shadow-luxury scale-105"
                  : "bg-white text-charcoal hover:bg-gold/10 hover:scale-105 shadow-sm"
              }`}
            >
              {category === "all" ? "Tous" : category}
            </button>
          ))}
        </motion.div>

        {/* Masonry Gallery - Améliorée */}
        <div 
          className="columns-1 sm:columns-2 md:columns-2 lg:columns-3 xl:columns-4 gap-4 sm:gap-6"
          role="grid"
          aria-label="Galerie de bijoux"
        >
          {filteredJewels.map((jewel, index) => (
            <motion.article
              key={jewel.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="mb-4 sm:mb-6 break-inside-avoid cursor-pointer group"
              onClick={() => setSelectedJewel(jewel)}
              role="gridcell"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedJewel(jewel);
                }
              }}
              aria-label={`Voir les détails de ${jewel.title}`}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-luxury hover:shadow-luxury-hover transition-all duration-500">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={jewel.image}
                    alt={jewel.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-white font-display font-semibold text-lg mb-1">
                      {jewel.title}
                    </h3>
                    <p className="text-white/90 text-sm line-clamp-2">
                      {jewel.description}
                    </p>
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-lg sm:text-xl font-display font-semibold text-charcoal mb-2 group-hover:text-gold transition-colors">
                    {jewel.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal/70 line-clamp-2">
                    {jewel.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox - Amélioré */}
      <AnimatePresence>
        {selectedJewel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedJewel(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="max-w-5xl w-full bg-off-white rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto shadow-luxury-hover"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square md:aspect-video bg-charcoal">
                <Image
                  src={selectedJewel.image}
                  alt={selectedJewel.title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-charcoal">
                    {selectedJewel.title}
                  </h2>
                  <button
                    onClick={() => setSelectedJewel(null)}
                    className="text-charcoal hover:text-gold transition-colors focus-visible-ring rounded-full p-2 hover:bg-charcoal/5"
                    aria-label="Fermer"
                  >
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-lg md:text-xl text-charcoal/80 mb-8 leading-relaxed">
                  {selectedJewel.description}
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-gold/5 p-6 rounded-xl">
                    <h3 className="text-2xl font-display font-semibold text-charcoal mb-4">
                      Matériaux
                    </h3>
                    <ul className="space-y-2">
                      {selectedJewel.materials.map((material, idx) => (
                        <li key={idx} className="text-charcoal/80 flex items-center">
                          <span className="text-gold mr-2">✦</span>
                          {material}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {selectedJewel.stones && selectedJewel.stones.length > 0 && (
                    <div className="bg-gold/5 p-6 rounded-xl">
                      <h3 className="text-2xl font-display font-semibold text-charcoal mb-4">
                        Pierres
                      </h3>
                      <ul className="space-y-2">
                        {selectedJewel.stones.map((stone, idx) => (
                          <li key={idx} className="text-charcoal/80 flex items-center">
                            <span className="text-gold mr-2">✦</span>
                            {stone}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
