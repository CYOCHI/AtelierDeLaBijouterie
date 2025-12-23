import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Réparation de bijoux Montpellier | Artisan Joaillier Hérault (34)",
  description: "Service de réparation et restauration de bijoux à Montpellier, Béziers et dans tout l'Hérault (34). Nettoyage, sertissage, mise à taille et restauration de bijoux anciens.",
  keywords: [
    "réparation bijoux Montpellier",
    "artisan joaillier Hérault",
    "restauration bijoux anciens Béziers",
    "réparation bijoux 34",
    "sertissage bijoux Montpellier",
    "nettoyage bijoux Hérault",
    "mise à taille bague",
  ],
  openGraph: {
    title: "Réparation de bijoux Montpellier | Artisan Joaillier Hérault (34)",
    description: "Service de réparation et restauration de bijoux à Montpellier, Béziers et dans tout l'Hérault (34).",
    type: "website",
    locale: "fr_FR",
  },
};

export default function ReparationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

