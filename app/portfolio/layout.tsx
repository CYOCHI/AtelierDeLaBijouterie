import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio - L'Art de la Bijouterie | Créations & Restaurations",
  description: "Découvrez notre portfolio de créations et restaurations de bijoux. Bagues, colliers, bracelets et bijoux sur mesure réalisés par notre artisan joaillier.",
  keywords: ["portfolio bijoux", "créations bijoux", "bijoux sur mesure", "restauration bijoux", "galerie bijoux"],
  openGraph: {
    title: "Portfolio - L'Art de la Bijouterie",
    description: "Découvrez notre portfolio de créations et restaurations de bijoux.",
    type: "website",
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

