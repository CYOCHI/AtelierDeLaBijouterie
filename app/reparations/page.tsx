"use client";

import { motion } from "framer-motion";
import RepairForm from "@/components/RepairForm";

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6 },
};

const slideUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export default function Reparations() {
  return (
    <div className="min-h-screen relative">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 md:py-20 lg:py-32 bg-gradient-to-br from-off-white via-gold/10 to-off-white overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/12 to-gold/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(201,169,97,0.1),transparent_60%)]"></div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeIn}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              variants={slideUp}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold text-charcoal mb-4 sm:mb-6 px-4"
            >
              <span className="text-gradient-gold">Réparation</span> de bijoux
              <br />
              <span className="text-charcoal">Montpellier</span>
            </motion.h1>
            <motion.p
              variants={slideUp}
              className="text-lg sm:text-xl md:text-2xl text-charcoal/70 max-w-3xl mx-auto leading-relaxed mb-3 sm:mb-4 px-4"
            >
              Artisan Joaillier Hérault (34) spécialisé dans la restauration de bijoux anciens à Béziers et Montpellier
            </motion.p>
            <motion.p
              variants={slideUp}
              className="text-base sm:text-lg text-charcoal/60 px-4"
            >
              Expertise et savoir-faire au service de vos bijoux précieux
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-32 bg-off-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-12 sm:mb-16"
          >
            <motion.h2
              variants={slideUp}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-charcoal mb-4 sm:mb-6 px-4"
            >
              Nos Services de Réparation & Transformation
            </motion.h2>
            <motion.p
              variants={slideUp}
              className="text-lg sm:text-xl text-charcoal/70 max-w-3xl mx-auto px-4"
            >
              Des techniques artisanales éprouvées pour redonner vie à vos bijoux
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 mb-16 sm:mb-20">
            {[
              {
                title: "Nettoyage Professionnel",
                description: "Redonnez tout leur éclat à vos bijoux avec notre service de nettoyage professionnel. Nous utilisons des techniques douces adaptées à chaque type de métal et de pierre, préservant ainsi leur intégrité et leur beauté naturelle.",
                icon: "✨",
                color: "from-gold/25 to-gold/10",
              },
              {
                title: "Mise à Taille",
                description: "Ajustement de la taille de vos bagues, qu'il s'agisse d'agrandir ou de réduire. Nous préservons l'intégrité et l'esthétique de votre bijou tout en garantissant un confort optimal.",
                icon: "🔧",
                color: "from-charcoal/15 to-charcoal/8",
              },
              {
                title: "Restauration Bijoux Anciens",
                description: "Restauration de bijoux anciens et familiaux avec respect de leur histoire et de leur authenticité. Expertise dans la réparation de bijoux anciens à Béziers et dans tout l'Hérault, préservant leur valeur sentimentale et patrimoniale.",
                icon: "🏛️",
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

      {/* Process Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-charcoal via-charcoal/95 to-charcoal text-off-white relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/15 via-gold/8 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(201,169,97,0.12),transparent_60%)]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <div className="inline-block mb-6">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mx-auto shadow-diamond"
                >
                  <path
                    d="M24 4L30 18L24 44L18 18L24 4Z"
                    fill="url(#processDiamondGradient)"
                  />
                  <path
                    d="M24 8L28 18L24 40L20 18L24 8Z"
                    fill="url(#processDiamondShine)"
                    opacity="0.6"
                  />
                  <circle cx="24" cy="18" r="2" fill="#FFFFFF" opacity="0.8" />
                  <defs>
                    <linearGradient id="processDiamondGradient" x1="24" y1="4" x2="24" y2="44" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#D4AF37" />
                      <stop offset="50%" stopColor="#F4D03F" />
                      <stop offset="100%" stopColor="#D4AF37" />
                    </linearGradient>
                    <linearGradient id="processDiamondShine" x1="24" y1="8" x2="24" y2="40" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                      <stop offset="50%" stopColor="#F4D03F" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
                Notre Processus
              </h2>
              <p className="text-xl text-off-white/80">
                Un accompagnement personnalisé à chaque étape
              </p>
            </div>
            
            <div className="space-y-8">
              {[
                {
                  step: "1",
                  title: "Analyse & Diagnostic",
                  description: "Analyse détaillée de votre bijou et diagnostic des réparations nécessaires. Nous examinons chaque détail pour comprendre vos besoins et vous proposer la meilleure solution.",
                },
                {
                  step: "2",
                  title: "Échange & Discussion",
                  description: "Échange personnalisé pour discuter de vos attentes et des possibilités. Nous vous conseillons et répondons à toutes vos questions pour vous accompagner dans votre projet.",
                },
                {
                  step: "3",
                  title: "Réalisation Artisanale",
                  description: "Réalisation des réparations par nos artisans joailliers expérimentés. Chaque intervention est réalisée avec le plus grand soin et respect des techniques traditionnelles.",
                },
                {
                  step: "4",
                  title: "Contrôle Qualité",
                  description: "Contrôle qualité rigoureux et remise de votre bijou restauré. Nous garantissons la qualité de notre travail et votre satisfaction totale.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  variants={slideUp}
                  className="flex gap-6 items-start bg-off-white/5 backdrop-blur-sm p-6 rounded-xl border border-off-white/10"
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-gold text-charcoal rounded-full flex items-center justify-center font-display font-bold text-2xl">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-display font-semibold text-gold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-off-white/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 md:py-32 bg-off-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-gold/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto"
          >
            <motion.div
              variants={slideUp}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-charcoal mb-6">
                Contactez-nous pour un <span className="text-gradient-gold">Échange</span>
              </h2>
              <p className="text-xl text-charcoal/70 leading-relaxed">
                Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais pour discuter de votre projet
              </p>
            </motion.div>
            <motion.div
              variants={slideUp}
            >
              <RepairForm />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
