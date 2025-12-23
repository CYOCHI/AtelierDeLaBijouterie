import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-charcoal text-off-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-20"></div>
      
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 mb-10 sm:mb-12">
          <div>
            <Logo variant="footer" className="mb-6" />
            <p className="text-off-white/80 leading-relaxed mb-4 text-sm sm:text-base">
              Artisan joaillier spécialisé dans la création, réparation et restauration de bijoux précieux. Plus de 20 ans d&apos;expérience au service de l&apos;excellence.
            </p>
            <div className="flex items-center gap-2 text-gold">
              <svg
                width="20"
                height="20"
                viewBox="0 0 52 52"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M26 6L33 22L26 48L19 22L26 6Z"
                  fill="currentColor"
                  opacity="0.8"
                />
              </svg>
              <span className="text-xs sm:text-sm font-semibold">Excellence & Tradition</span>
            </div>
          </div>
          
          <nav aria-label="Navigation du pied de page">
            <h4 className="text-lg sm:text-xl font-display font-semibold mb-4 sm:mb-6 text-gold">Navigation</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link 
                  href="/" 
                  className="text-off-white/80 hover:text-gold transition-colors duration-300 focus-visible-ring rounded inline-block text-sm sm:text-base"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link 
                  href="/portfolio" 
                  className="text-off-white/80 hover:text-gold transition-colors duration-300 focus-visible-ring rounded inline-block text-sm sm:text-base"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link 
                  href="/reparations" 
                  className="text-off-white/80 hover:text-gold transition-colors duration-300 focus-visible-ring rounded inline-block text-sm sm:text-base"
                >
                  Réparations
                </Link>
              </li>
              <li>
                <Link 
                  href="/a-propos" 
                  className="text-off-white/80 hover:text-gold transition-colors duration-300 focus-visible-ring rounded inline-block text-sm sm:text-base"
                >
                  À Propos
                </Link>
              </li>
            </ul>
          </nav>
          
          <address className="not-italic">
            <h4 className="text-lg sm:text-xl font-display font-semibold mb-4 sm:mb-6 text-gold">Contact</h4>
            <div className="space-y-2 sm:space-y-3 text-off-white/80 text-sm sm:text-base">
              <p className="flex items-start">
                <span className="text-gold mr-2" aria-hidden="true">📍</span>
                <span>Montpellier, Hérault (34)</span>
              </p>
              <p className="flex items-start">
                <span className="text-gold mr-2" aria-hidden="true">🏛️</span>
                <span>Artisan joaillier spécialisé dans la réparation de bijoux</span>
              </p>
              <p className="flex items-start">
                <span className="text-gold mr-2" aria-hidden="true">✨</span>
                <span>Service disponible dans tout l&apos;Hérault</span>
              </p>
            </div>
          </address>
        </div>
        
        <div className="border-t border-off-white/10 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-off-white/60 text-xs sm:text-sm">
              &copy; {currentYear} L&apos;Art de la Bijouterie. Tous droits réservés.
            </p>
            <div className="flex items-center gap-2 text-off-white/60 text-xs sm:text-sm">
              <span>Créé avec</span>
              <svg width="16" height="16" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gold">
                <path d="M26 6L33 22L26 48L19 22L26 6Z" fill="currentColor" opacity="0.8" />
              </svg>
              <span>pour vos bijoux précieux</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
