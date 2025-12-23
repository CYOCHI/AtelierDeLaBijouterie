import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-off-white">
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-charcoal mb-6">
            Bijouterie d&apos;Art
          </h1>
          <p className="text-xl md:text-2xl text-charcoal/70 mb-8 max-w-2xl mx-auto">
            L&apos;art de la bijouterie à votre service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/portfolio"
              className="px-8 py-3 bg-gold text-charcoal font-semibold rounded-lg hover:bg-gold/90 transition-colors"
            >
              Découvrir nos créations
            </Link>
            <Link
              href="/reparations"
              className="px-8 py-3 border-2 border-gold text-gold font-semibold rounded-lg hover:bg-gold/10 transition-colors"
            >
              Nos services de réparation
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-off-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-charcoal mb-12 text-center">
            Nos Services
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-display font-semibold text-charcoal mb-3">
                Création sur mesure
              </h3>
              <p className="text-charcoal/70">
                Des bijoux uniques créés selon vos désirs et votre personnalité.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-display font-semibold text-charcoal mb-3">
                Réparation & Restauration
              </h3>
              <p className="text-charcoal/70">
                Redonnez vie à vos bijoux anciens ou endommagés avec notre expertise.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-display font-semibold text-charcoal mb-3">
                Nettoyage & Entretien
              </h3>
              <p className="text-charcoal/70">
                Un nettoyage professionnel pour faire briller vos bijoux comme au premier jour.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
