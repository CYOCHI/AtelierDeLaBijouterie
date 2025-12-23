"use client";

import RepairForm from "@/components/RepairForm";

export default function Reparations() {
  return (
    <div className="min-h-screen">
      <section className="relative py-12 sm:py-16 md:py-20 lg:py-32 bg-gradient-to-br from-off-white via-gold/5 to-off-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent"></div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-4 sm:mb-6">
              <span className="text-gold text-4xl sm:text-5xl md:text-6xl font-display" aria-hidden="true">✦</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold text-charcoal mb-4 sm:mb-6 px-4">
              <span className="text-gradient-gold">Réparation</span> de bijoux
              <br />
              <span className="text-charcoal">Montpellier</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-charcoal/70 max-w-3xl mx-auto leading-relaxed mb-3 sm:mb-4 px-4">
              Artisan Joaillier Hérault (34) spécialisé dans la restauration de bijoux anciens à Béziers et Montpellier
            </p>
            <p className="text-base sm:text-lg text-charcoal/60 px-4">
              Expertise et savoir-faire au service de vos bijoux précieux
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 lg:py-32 bg-off-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-block mb-4">
              <span className="text-gold text-4xl sm:text-5xl md:text-6xl font-display" aria-hidden="true">✦</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-charcoal mb-4 sm:mb-6 px-4">
              Nos Services de Réparation & Transformation
            </h2>
            <p className="text-lg sm:text-xl text-charcoal/70 max-w-3xl mx-auto px-4">
              Des techniques artisanales éprouvées pour redonner vie à vos bijoux
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-16 sm:mb-20">
            {[
              {
                title: "Nettoyage Professionnel",
                description: "Redonnez tout leur éclat à vos bijoux avec notre service de nettoyage professionnel. Nous utilisons des techniques douces adaptées à chaque type de métal et de pierre, préservant ainsi leur intégrité et leur beauté naturelle.",
                icon: "✨",
              },
              {
                title: "Sertissage & Remontage",
                description: "Remontage et sertissage de pierres précieuses avec précision millimétrique. Nous garantissons la sécurité de vos pierres et la qualité de notre travail, en respectant les techniques traditionnelles de la joaillerie.",
                icon: "💎",
              },
              {
                title: "Mise à Taille",
                description: "Ajustement de la taille de vos bagues, qu'il s'agisse d'agrandir ou de réduire. Nous préservons l'intégrité et l'esthétique de votre bijou tout en garantissant un confort optimal.",
                icon: "🔧",
              },
              {
                title: "Restauration Bijoux Anciens",
                description: "Restauration de bijoux anciens et familiaux avec respect de leur histoire et de leur authenticité. Expertise dans la réparation de bijoux anciens à Béziers et dans tout l'Hérault, préservant leur valeur sentimentale et patrimoniale.",
                icon: "🏛️",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 lg:p-10 rounded-2xl shadow-luxury hover:shadow-luxury-hover transition-all duration-500 group"
              >
                <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl lg:text-3xl font-display font-semibold text-charcoal mb-4 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-charcoal/70 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gradient-to-br from-charcoal to-charcoal/90 text-off-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block mb-6">
                <span className="text-gold text-6xl font-display" aria-hidden="true">✦</span>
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
                  description: "Analyse détaillée de votre bijou et diagnostic des réparations nécessaires. Nous examinons chaque détail pour établir un devis précis et transparent.",
                },
                {
                  step: "2",
                  title: "Devis Gratuit",
                  description: "Devis gratuit et détaillé avec explication des travaux à réaliser. Aucun engagement de votre part, vous décidez en toute connaissance de cause.",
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
                <div
                  key={index}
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-off-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-gold/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block mb-6">
                <span className="text-gold text-6xl font-display" aria-hidden="true">✦</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-charcoal mb-6">
                Demandez un <span className="text-gradient-gold">Devis Gratuit</span>
              </h2>
              <p className="text-xl text-charcoal/70 leading-relaxed">
                Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais
              </p>
            </div>
            <RepairForm />
          </div>
        </div>
      </section>
    </div>
  );
}
