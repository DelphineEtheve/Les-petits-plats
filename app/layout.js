import "./globals.css";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    default: "Les Petits Plats — Recettes du quotidien",
    template: "%s | Les Petits Plats",
  },
  description:
    "Trouvez votre prochaine recette parmi 50 idées simples et délicieuses. Recherchez par ingrédient, appareil ou ustensile.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}