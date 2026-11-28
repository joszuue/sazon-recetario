import type { Metadata } from "next";
import FavoritesList from "@/components/FavoritesList";

export const metadata: Metadata = {
  title: "Mis favoritos",
  description: "Las recetas que guardaste en este dispositivo.",
};

export default function FavoritosPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Mis favoritos</h1>
        <p className="text-tinta-suave">
          Se guardan en tu navegador, así que no necesitas crear una cuenta.
        </p>
      </header>
      <FavoritesList />
    </div>
  );
}
