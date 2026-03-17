import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ya-Hala | Restaurant Libanais à Cotonou, Benin",
  description: "Découvrez les saveurs authentiques du Liban chez Ya-Hala, votre restaurant libanais à Cotonou. Cuisine traditionnelle, ingredients frais, 25+ années d'expérience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
