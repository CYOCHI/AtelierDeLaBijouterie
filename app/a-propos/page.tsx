"use client";

import { motion } from "framer-motion";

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

export default function APropos() {
  return (
    <div className="min-h-screen relative">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-gradient-to-br from-off-white via-gold/10 to-off-white overflow-hidden">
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
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-charcoal mb-6 md:mb-8"
            >
              Notre Histoire
            </motion.h1>
            <motion.p
              variants={slideUp}
              className="text-lg sm:text-xl md:text-2xl text-charcoal/80 max-w-3xl mx-auto leading-relaxed"
            >
              L&apos;Art de la Bijouterie, une passion transmise de génération en génération
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-off-white relative z-10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeIn}
              className="prose prose-lg max-w-none"
            >
              <motion.p
                variants={slideUp}
                className="text-lg md:text-xl text-charcoal/80 leading-relaxed mb-6"
              >
                <strong className="text-charcoal">L&apos;Art de la Bijouterie</strong> est née d&apos;une passion pour la joaillerie nourrie par plus de 20 ans d&apos;expérience. 
                Après avoir perfectionné son art auprès des plus grands, notre artisan joaillier se lance aujourd&apos;hui à son compte pour vous offrir son savoir-faire unique.
              </motion.p>
              
              <motion.p
                variants={slideUp}
                className="text-lg md:text-xl text-charcoal/80 leading-relaxed mb-6"
              >
                Chaque bijou que nous créons, réparons ou restaurons porte en lui l&apos;histoire de nos clients. 
                Nous croyons que la joaillerie ne se résume pas à la beauté esthétique, mais qu&apos;elle incarne 
                des émotions, des souvenirs et des moments précieux de la vie.
              </motion.p>
              
              <motion.p
                variants={slideUp}
                className="text-lg md:text-xl text-charcoal/80 leading-relaxed mb-8"
              >
                Notre savoir-faire allie techniques traditionnelles et innovations modernes, garantissant à chaque 
                pièce une qualité exceptionnelle et une durabilité à toute épreuve. Que ce soit pour une création 
                sur mesure, une réparation délicate ou la restauration d&apos;un bijou ancien, nous mettons tout 
                notre cœur à l&apos;ouvrage.
              </motion.p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={slideUp}
                className="bg-white p-8 rounded-2xl shadow-luxury border border-charcoal/5"
              >
                <h3 className="text-2xl font-display font-semibold text-charcoal mb-4">Nos Valeurs</h3>
                <ul className="space-y-3 text-charcoal/80">
                  <li className="flex items-start">
                    <span className="text-gold mr-3 mt-1">✦</span>
                    <span>Excellence dans chaque détail</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-3 mt-1">✦</span>
                    <span>Respect des techniques ancestrales</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-3 mt-1">✦</span>
                    <span>Écoute et conseil personnalisé</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-3 mt-1">✦</span>
                    <span>Transparence et confiance</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={slideUp}
                className="bg-white p-8 rounded-2xl shadow-luxury border border-charcoal/5"
              >
                <h3 className="text-2xl font-display font-semibold text-charcoal mb-4">Notre Engagement</h3>
                <ul className="space-y-3 text-charcoal/80">
                  <li className="flex items-start">
                    <span className="text-gold mr-3 mt-1">✦</span>
                    <span>Matériaux de qualité supérieure</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-3 mt-1">✦</span>
                    <span>Travail artisanal méticuleux</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-3 mt-1">✦</span>
                    <span>Satisfaction garantie</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-3 mt-1">✦</span>
                    <span>Accompagnement personnalisé</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

