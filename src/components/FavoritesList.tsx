"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useFavorites } from "@/hooks/useFavorites";
import { categoryEs } from "@/lib/i18n";
import MealCard from "./MealCard";
import { GridSkeleton } from "./Skeletons";

export default function FavoritesList() {
  const { favorites, ready, clearFavorites } = useFavorites();
  const [filter, setFilter] = useState("todas");
  const [confirming, setConfirming] = useState(false);

  const categories = useMemo(
    () => Array.from(new Set(favorites.map((f) => f.category).filter(Boolean))) as string[],
    [favorites],
  );

  // Si se elimina el último favorito de la categoría elegida, volvemos a "todas".
  const activeFilter = filter === "todas" || categories.includes(filter) ? filter : "todas";
  const visible =
    activeFilter === "todas" ? favorites : favorites.filter((f) => f.category === activeFilter);

  if (!ready) return <GridSkeleton count={4} />;

  if (favorites.length === 0) {
    return (
      <div className="rounded-3xl bg-papel p-10 text-center sm:p-16">
        <p className="text-5xl" aria-hidden="true">🤍</p>
        <h2 className="mt-4 font-display text-2xl font-semibold">Aún no tienes favoritos</h2>
        <p className="mx-auto mt-2 max-w-md text-tinta-suave">
          Pulsa el corazón de cualquier receta para guardarla aquí.
        </p>
        <Link
          href="/recetas"
          className="mt-6 inline-block rounded-full bg-terracota px-6 py-3 font-semibold text-white hover:bg-terracota-oscuro"
        >
          Descubrir recetas
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {["todas", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeFilter === c ? "bg-tinta text-crema" : "bg-papel hover:bg-tinta/10"
              }`}
            >
              {c === "todas" ? `Todas (${favorites.length})` : categoryEs(c)}
            </button>
          ))}
        </div>

        {confirming ? (
          <div className="flex items-center gap-2 text-sm">
            <span>¿Borrar todo?</span>
            <button
              type="button"
              onClick={() => {
                clearFavorites();
                setConfirming(false);
              }}
              className="rounded-full bg-terracota px-3 py-1 font-semibold text-white"
            >
              Sí
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="rounded-full bg-papel px-3 py-1 font-semibold"
            >
              No
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="text-sm font-semibold text-tinta-suave hover:text-terracota"
          >
            Vaciar favoritos
          </button>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((meal) => (
          <MealCard key={meal.id} meal={meal} />
        ))}
      </div>
    </div>
  );
}
