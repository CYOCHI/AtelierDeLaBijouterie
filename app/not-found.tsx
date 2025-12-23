import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-off-white px-4">
      <div className="text-center max-w-2xl mx-auto">
        <div className="mb-8">
          <svg
            width="120"
            height="120"
            viewBox="0 0 52 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto opacity-50"
          >
            <path
              d="M26 6L33 22L26 48L19 22L26 6Z"
              fill="url(#notFoundDiamond)"
            />
            <defs>
              <linearGradient id="notFoundDiamond" x1="26" y1="6" x2="26" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#F4D03F" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-display font-bold text-charcoal mb-4">
          404
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-display font-semibold text-charcoal/80 mb-4">
          Page non trouvée
        </h2>
        
        <p className="text-lg md:text-xl text-charcoal/70 mb-8 leading-relaxed">
          Désolé, la page que vous recherchez n&apos;existe pas ou a été déplacée.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-3 bg-gold text-charcoal font-semibold rounded-lg hover:bg-gold/90 transition-colors focus-visible-ring shadow-luxury"
          >
            Retour à l&apos;accueil
          </Link>
          <Link
            href="/portfolio"
            className="px-8 py-3 border-2 border-gold text-gold font-semibold rounded-lg hover:bg-gold hover:text-charcoal transition-all focus-visible-ring"
          >
            Voir le portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}

