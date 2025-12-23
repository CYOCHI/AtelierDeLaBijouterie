import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "L'Art de la Bijouterie - Réparation & Création de Bijoux | Montpellier, Hérault (34)",
  description: "Artisan joaillier spécialisé dans la réparation, restauration et création de bijoux. Service de réparation de bijoux à Montpellier, Béziers et dans tout l'Hérault (34).",
  keywords: ["bijouterie", "réparation bijoux", "joaillier Montpellier", "artisan joaillier Hérault", "restauration bijoux anciens", "Béziers", "34"],
  authors: [{ name: "L'Art de la Bijouterie" }],
  openGraph: {
    title: "L'Art de la Bijouterie - Réparation & Création de Bijoux",
    description: "Artisan joaillier spécialisé dans la réparation, restauration et création de bijoux à Montpellier et dans l'Hérault (34).",
    type: "website",
    locale: "fr_FR",
    siteName: "L'Art de la Bijouterie",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#C9A961",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <body className={inter.className}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-gold focus:text-charcoal focus:rounded-lg focus:font-semibold">
          Aller au contenu principal
        </a>
        <Header />
        <main id="main-content" className="min-h-screen relative" role="main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

