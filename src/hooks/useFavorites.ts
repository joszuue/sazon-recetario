"use client";

import { useCallback, useEffect, useState } from "react";
import type { MealSummary } from "@/lib/types";

const STORAGE_KEY = "sazon:favoritos";
const EVENT_NAME = "sazon:favoritos-actualizados";

function readStorage(): MealSummary[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as MealSummary[]) : [];
  } catch {
    return [];
  }
}

function writeStorage(list: MealSummary[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Almacenamiento lleno o bloqueado (modo privado): seguimos en memoria.
  }
  // Avisamos a los demás componentes montados (Navbar, botones, página de favoritos).
  window.dispatchEvent(new Event(EVENT_NAME));
}

/**
 * Favoritos persistidos en localStorage.
 * - useState guarda la lista en memoria.
 * - useEffect la carga al montar y se suscribe a cambios (misma pestaña y otras pestañas).
 */
export function useFavorites() {
  const [favorites, setFavorites] = useState<MealSummary[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => setFavorites(readStorage());
    sync();
    setReady(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) sync();
    };
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.some((f) => f.id === id),
    [favorites],
  );

  const toggleFavorite = useCallback((meal: MealSummary) => {
    const current = readStorage();
    const exists = current.some((f) => f.id === meal.id);
    const next = exists
      ? current.filter((f) => f.id !== meal.id)
      : [
          {
            id: meal.id,
            name: meal.name,
            thumbnail: meal.thumbnail,
            category: meal.category,
            area: meal.area,
          },
          ...current,
        ];
    writeStorage(next);
  }, []);

  const clearFavorites = useCallback(() => writeStorage([]), []);

  return { favorites, ready, isFavorite, toggleFavorite, clearFavorites };
}
