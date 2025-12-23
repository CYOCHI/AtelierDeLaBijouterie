"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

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
              fill="url(#errorDiamond)"
            />
            <defs>
              <linearGradient id="errorDiamond" x1="26" y1="6" x2="26" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#F4D03F" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-display font-bold text-charcoal mb-4">
          Oups, une erreur est survenue
        </h1>
        
        <p className="text-lg md:text-xl text-charcoal/70 mb-8 leading-relaxed">
          Nous sommes désolés, une erreur inattendue s&apos;est produite. 
          Veuillez réessayer ou retourner à la page d&apos;accueil.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="px-8 py-3 bg-gold text-charcoal font-semibold rounded-lg hover:bg-gold/90 transition-colors focus-visible-ring shadow-luxury"
          >
            Réessayer
          </button>
          <Link
            href="/"
            className="px-8 py-3 border-2 border-gold text-gold font-semibold rounded-lg hover:bg-gold hover:text-charcoal transition-all focus-visible-ring"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

