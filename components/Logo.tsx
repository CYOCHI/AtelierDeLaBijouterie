"use client";

import Link from "next/link";
import Image from "next/image";

export default function Logo({ className = "", variant = "default" }: { className?: string; variant?: "default" | "footer" }) {
  const isFooter = variant === "footer";
  
  return (
    <Link
      href="/"
      className={`flex items-center gap-3 md:gap-4 group transition-all duration-300 ${className}`}
      aria-label="L'Art de la Bijouterie - Accueil"
    >
      {/* Logo Image - Mis en valeur avec effets */}
      <div className="relative flex-shrink-0">
        <div className={`absolute inset-0 bg-gold/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isFooter ? 'scale-75' : 'scale-100'}`}></div>
        <div className={`relative ${isFooter ? 'p-1' : 'p-1.5'} rounded-full bg-gradient-to-br from-gold/10 to-transparent border border-gold/20 group-hover:border-gold/40 transition-all duration-300`}>
          <Image
            src="/logo.png"
            alt="L'Art de la Bijouterie"
            width={isFooter ? 64 : 88}
            height={isFooter ? 64 : 88}
            className="transition-all duration-300 group-hover:scale-110 object-contain drop-shadow-lg group-hover:drop-shadow-xl"
            priority
          />
        </div>
      </div>
      
      {/* Texte du logo - Amélioré */}
      <div className="flex flex-col leading-tight">
        <span className={`font-display font-bold ${isFooter ? 'text-xl text-off-white' : 'text-2xl md:text-3xl lg:text-4xl text-charcoal'} group-hover:text-gold transition-colors duration-300`}>
          L&apos;Art de la
        </span>
        <span className={`font-display font-semibold ${isFooter ? 'text-base text-gold' : 'text-lg md:text-xl lg:text-2xl text-gold'} -mt-0.5 group-hover:text-gold-light transition-colors duration-300`}>
          Bijouterie
        </span>
      </div>
    </Link>
  );
}
