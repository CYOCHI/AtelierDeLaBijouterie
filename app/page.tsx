"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6 },
};

const slideUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.2 },
};

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-charcoal">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-off-white relative">
      {/* Hero Section - Amélioré avec meilleure hiérarchie */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-off-white via-gold/10 to-off-white"></div>
        <div className="absolute top-10 right-10 md:top-20 md:right-20 w-32 h-32 md:w-64 md:h-64 bg-gold/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 md:bottom-20 md:left-20 w-48 h-48 md:w-96 md:h-96 bg-gold/12 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,169,97,0.08),transparent_70%)]"></div>
        
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeIn}
          className="relative container mx-auto px-4 text-center z-10"
        >
          <motion.div
            variants={slideUp}
            className="mb-8"
          >
            <span className="inline-block px-5 py-2.5 bg-gold/15 text-gold font-semibold rounded-full text-xs sm:text-sm tracking-wider uppercase border border-gold/30">
              Artisan Joaillier d&apos;Excellence
            </span>
          </motion.div>
          
          <motion.h1
            variants={slideUp}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-display font-bold text-charcoal mb-6 md:mb-8 leading-tight px-4"
          >
            <span className="block mb-2">L&apos;Art de la</span>
            <span className="text-gradient-gold block">Bijouterie</span>
          </motion.h1>
          
          <motion.p
            variants={slideUp}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-charcoal/80 mb-4 md:mb-6 max-w-3xl mx-auto font-light px-4 leading-relaxed"
          >
            Excellence artisanale au service de vos bijoux précieux
          </motion.p>
          
          <motion.p
            variants={slideUp}
            className="text-base sm:text-lg md:text-xl text-charcoal/70 mb-10 md:mb-14 max-w-2xl mx-auto px-4"
          >
            Une passion pour la joaillerie nourrie par plus de 20 ans d&apos;expérience
          </motion.p>
          
          <motion.div
            variants={slideUp}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4"
          >
            <Link
              href="/portfolio"
              className="group relative w-full sm:w-auto px-10 sm:px-12 py-4 sm:py-5 bg-gold text-charcoal font-semibold text-lg rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 focus-visible-ring shadow-luxury hover:shadow-luxury-hover text-center"
              aria-label="Découvrir notre portfolio de créations"
            >
              <span className="relative z-10">Découvrir nos créations</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold to-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link
              href="/reparations"
              className="w-full sm:w-auto px-10 sm:px-12 py-4 sm:py-5 border-2 border-gold text-gold font-semibold text-lg rounded-lg hover:bg-gold hover:text-charcoal transition-all duration-300 focus-visible-ring hover:scale-105 text-center"
              aria-label="Découvrir nos services de réparation"
            >
              Nos services de réparation
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section - Améliorée avec meilleure présentation */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 bg-off-white relative z-10">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <motion.h2
              variants={slideUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-charcoal mb-4 md:mb-6"
            >
              Nos Services
            </motion.h2>
            <motion.p
              variants={slideUp}
              className="text-lg sm:text-xl md:text-2xl text-charcoal/80 max-w-2xl mx-auto leading-relaxed px-4"
            >
              Expertise et savoir-faire au service de vos bijoux précieux
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
            {[
              {
                title: "Création sur mesure",
                description: "Des bijoux uniques créés selon vos désirs et votre personnalité. Chaque pièce est une œuvre d'art personnalisée, réalisée avec les matériaux les plus précieux.",
                icon: "✨",
                color: "from-gold/25 to-gold/10",
              },
              {
                title: "Réparation & Restauration",
                description: "Redonnez vie à vos bijoux anciens ou endommagés avec notre expertise. Préservation de l'authenticité et de la valeur de vos pièces précieuses.",
                icon: "🔧",
                color: "from-charcoal/15 to-charcoal/8",
              },
              {
                title: "Nettoyage & Entretien",
                description: "Un nettoyage professionnel pour faire briller vos bijoux comme au premier jour. Techniques douces et respectueuses des matériaux précieux.",
                icon: "💎",
                color: "from-gold/25 to-gold/10",
              },
            ].map((service, index) => (
              <motion.article
                key={index}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={slideUp}
                whileHover={{ y: -8 }}
                className="group relative bg-white p-8 lg:p-10 rounded-2xl shadow-luxury hover:shadow-luxury-hover transition-all duration-500 overflow-hidden border border-charcoal/5"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative z-10">
                  <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-display font-semibold text-charcoal mb-4 group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-charcoal/75 leading-relaxed text-base">{service.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section Témoignages - Nouvelle section inspirée de la concurrence */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-off-white to-charcoal/5 text-charcoal relative overflow-hidden z-10">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12 md:mb-16"
          >
            <motion.h2
              variants={slideUp}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-charcoal mb-4 md:mb-6"
            >
              Ce que disent nos clients
            </motion.h2>
            <motion.p
              variants={slideUp}
              className="text-lg md:text-xl text-charcoal/70 max-w-2xl mx-auto"
            >
              La satisfaction de nos clients est notre priorité
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                name: "Marie D.",
                location: "Montpellier",
                text: "Un service exceptionnel ! Ma bague de famille a été restaurée avec un soin remarquable. Je recommande vivement.",
                rating: 5,
              },
              {
                name: "Pierre L.",
                location: "Béziers",
                text: "Création sur mesure parfaite. L'équipe a su comprendre mes attentes et créer une pièce unique qui me correspond.",
                rating: 5,
              },
              {
                name: "Sophie M.",
                location: "Hérault",
                text: "Nettoyage professionnel de mes bijoux. Ils brillent comme au premier jour ! Service rapide et efficace.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={slideUp}
                className="bg-white p-8 rounded-2xl shadow-luxury border border-charcoal/5"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-gold text-xl">★</span>
                  ))}
                </div>
                <p className="text-charcoal/80 leading-relaxed mb-6 italic">
                  &quot;{testimonial.text}&quot;
                </p>
                <div className="border-t border-charcoal/10 pt-4">
                  <p className="font-semibold text-charcoal">{testimonial.name}</p>
                  <p className="text-sm text-charcoal/60">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Expertise - Simplifiée */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-off-white via-charcoal/95 to-charcoal text-off-white relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/15 via-gold/8 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(201,169,97,0.12),transparent_60%)]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2
              variants={slideUp}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-6"
            >
              Un Savoir-Faire Ancestral
            </motion.h2>
            <motion.p
              variants={slideUp}
              className="text-lg md:text-xl text-off-white/90 mb-12 leading-relaxed max-w-2xl mx-auto"
            >
              Depuis plus de trois décennies, nous perpétuons l&apos;art de la joaillerie avec passion et excellence.
            </motion.p>
            <div className="grid sm:grid-cols-3 gap-8 mt-12">
              {[
                { number: "35+", label: "Années d'expérience" },
                { number: "5000+", label: "Bijoux créés" },
                { number: "98%", label: "Clients satisfaits" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  variants={slideUp}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-off-white/80 text-sm md:text-base">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section - Améliorée */}
      <section className="py-24 md:py-32 bg-off-white relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/12 via-gold/6 to-gold/10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,169,97,0.1),transparent_70%)]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto"
          >
            <motion.h2
              variants={slideUp}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-charcoal mb-6"
            >
              Besoin de nos services ?
            </motion.h2>
            <motion.p
              variants={slideUp}
              className="text-xl md:text-2xl text-charcoal/80 mb-12 leading-relaxed"
            >
              Contactez-nous pour un échange personnalisé. 
              Nous sommes à votre écoute pour réaliser vos projets les plus précieux.
            </motion.p>
            <motion.div
              variants={slideUp}
            >
              <Link
                href="/reparations"
                className="group inline-block px-12 py-5 bg-gold text-charcoal font-semibold text-lg rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 focus-visible-ring shadow-luxury hover:shadow-luxury-hover"
              >
                <span className="relative z-10">Nous contacter</span>
                <div className="absolute inset-0 bg-gradient-to-r from-gold to-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
