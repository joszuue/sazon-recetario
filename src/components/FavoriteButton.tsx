"use client";

import { useFavorites } from "@/hooks/useFavorites";
import type { MealSummary } from "@/lib/types";

interface Props {
  meal: MealSummary;
  variant?: "icon" | "full";
}

export default function FavoriteButton({ meal, variant = "icon" }: Props) {
  const { isFavorite, toggleFavorite, ready } = useFavorites();
  const active = ready && isFavorite(meal.id);
  const label = active ? "Quitar de favoritos" : "Guardar en favoritos";

  const heart = (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.3 5 6.8 5c2 0 3.4 1.1 4.2 2.3h2C13.8 6.1 15.2 5 17.2 5c3.5 0 5.6 3.6 4.3 6.8C19.5 16.4 12 21 12 21z" />
    </svg>
  );

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={() => toggleFavorite(meal)}
        aria-pressed={active}
        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
          active
            ? "bg-terracota text-white hover:bg-terracota-oscuro"
            : "border border-terracota text-terracota hover:bg-terracota hover:text-white"
        }`}
      >
        {heart}
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        // La tarjeta completa es un enlace: evitamos navegar al pulsar el corazón.
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(meal);
      }}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={`grid h-10 w-10 place-items-center rounded-full shadow-md backdrop-blur transition-transform hover:scale-110 ${
        active ? "bg-terracota text-white" : "bg-white/90 text-terracota"
      }`}
    >
      {heart}
    </button>
  );
}
