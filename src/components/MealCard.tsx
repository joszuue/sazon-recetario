import Image from "next/image";
import Link from "next/link";
import type { MealSummary } from "@/lib/types";
import { areaEs, categoryEs } from "@/lib/i18n";
import FavoriteButton from "./FavoriteButton";

/**
 * Tarjeta de receta. No lleva "use client": puede renderizarse desde Server
 * Components, y solo el botón de favorito (FavoriteButton) se hidrata en el cliente.
 */
export default function MealCard({ meal, priority = false }: { meal: MealSummary; priority?: boolean }) {
  const meta = [categoryEs(meal.category), areaEs(meal.area)].filter(Boolean).join(" · ");

  return (
    <Link
      href={`/recetas/${meal.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-tinta/5 transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-papel">
        <Image
          src={meal.thumbnail}
          alt={meal.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute right-3 top-3">
          <FavoriteButton meal={meal} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        {meta && (
          <p className="text-xs font-semibold uppercase tracking-wider text-oliva">{meta}</p>
        )}
        <h3 className="font-display text-lg font-semibold leading-snug group-hover:text-terracota">
          {meal.name}
        </h3>
      </div>
    </Link>
  );
}
