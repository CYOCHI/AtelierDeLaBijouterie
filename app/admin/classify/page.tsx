"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ImageClassification {
  id: string;
  image: string;
  category: string;
  title: string;
  description: string;
}

const categories = [
  "Bagues",
  "Colliers",
  "Bracelets",
  "Boucles d'oreilles",
  "Pendentifs",
  "Broches",
  "Restauration",
  "Sur mesure",
  "Collection",
];

export default function ClassifyPage() {
  const [images, setImages] = useState<ImageClassification[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Charger toutes les images (1 à 47)
    const allImages: ImageClassification[] = Array.from({ length: 47 }, (_, i) => ({
      id: `${i + 1}`,
      image: `/img/${i + 1}.jpg`,
      category: "Collection",
      title: `Bijou ${i + 1}`,
      description: "",
    }));
    setImages(allImages);
    setIsLoading(false);
  }, []);

  const handleCategoryChange = (category: string) => {
    const updatedImages = [...images];
    updatedImages[currentIndex].category = category;
    setImages(updatedImages);
  };

  const handleNext = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSave = () => {
    // Générer le code TypeScript pour constants/jewels.ts
    const code = generateJewelsCode(images);
    console.log(code);
    
    // Copier dans le presse-papier (nécessite une API navigateur)
    navigator.clipboard.writeText(code);
    alert("Code copié dans le presse-papier !");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

  const currentImage = images[currentIndex];

  return (
    <div className="min-h-screen bg-off-white py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-display font-bold text-charcoal mb-4">
            Classification des Bijoux
          </h1>
          <p className="text-charcoal/70">
            Image {currentIndex + 1} sur {images.length}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Image Preview */}
          <div className="bg-white rounded-2xl shadow-luxury p-6">
            <div className="relative aspect-square mb-6 rounded-xl overflow-hidden">
              <Image
                src={currentImage.image}
                alt={currentImage.title}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Titre
                </label>
                <input
                  type="text"
                  value={currentImage.title}
                  onChange={(e) => {
                    const updated = [...images];
                    updated[currentIndex].title = e.target.value;
                    setImages(updated);
                  }}
                  className="w-full px-4 py-2 border-2 border-charcoal/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Description
                </label>
                <textarea
                  value={currentImage.description}
                  onChange={(e) => {
                    const updated = [...images];
                    updated[currentIndex].description = e.target.value;
                    setImages(updated);
                  }}
                  rows={4}
                  className="w-full px-4 py-2 border-2 border-charcoal/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold resize-none"
                />
              </div>
            </div>
          </div>

          {/* Category Selection */}
          <div className="bg-white rounded-2xl shadow-luxury p-6">
            <h2 className="text-2xl font-display font-bold text-charcoal mb-6">
              Catégorie
            </h2>
            
            <div className="grid grid-cols-2 gap-3 mb-8">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    currentImage.category === category
                      ? "bg-gold text-charcoal shadow-luxury scale-105"
                      : "bg-off-white text-charcoal hover:bg-gold/10 border-2 border-charcoal/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="flex-1 px-4 py-3 bg-charcoal text-off-white rounded-xl font-semibold hover:bg-charcoal/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Précédent
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex === images.length - 1}
                className="flex-1 px-4 py-3 bg-gold text-charcoal rounded-xl font-semibold hover:bg-gold/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Suivant
              </button>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-charcoal/70 mb-2">
                <span>Progression</span>
                <span>
                  {images.filter((img) => img.category !== "Collection").length} / {images.length}
                </span>
              </div>
              <div className="w-full bg-charcoal/10 rounded-full h-2">
                <div
                  className="bg-gold h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${(images.filter((img) => img.category !== "Collection").length / images.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              className="w-full px-6 py-4 bg-gold text-charcoal rounded-xl font-semibold hover:bg-gold/90 transition-colors shadow-luxury"
            >
              Générer le code
            </button>
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className="mt-8">
          <h3 className="text-xl font-display font-bold text-charcoal mb-4">
            Toutes les images
          </h3>
          <div className="grid grid-cols-8 md:grid-cols-12 gap-2">
            {images.map((img, index) => (
              <button
                key={img.id}
                onClick={() => setCurrentIndex(index)}
                className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                  index === currentIndex
                    ? "border-gold scale-110 shadow-luxury"
                    : "border-charcoal/20 hover:border-gold/50"
                }`}
              >
                <Image
                  src={img.image}
                  alt={img.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 12.5vw, 8.33vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-charcoal/80 text-white text-xs p-1 text-center">
                  {img.category}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function generateJewelsCode(images: ImageClassification[]): string {
  const jewelsCode = images
    .map((img) => {
      return `  {
    id: "${img.id}",
    image: "${img.image}",
    title: "${img.title}",
    description: "${img.description || "Description détaillée du bijou."}",
    materials: ["Or", "Argent"],
    category: "${img.category}",
  },`;
    })
    .join("\n");

  return `export const jewels: Jewel[] = [
${jewelsCode}
];`;
}

