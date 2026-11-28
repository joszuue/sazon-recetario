"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { MealSummary } from "@/lib/types";

const STORAGE_KEY = "sazon:favoritos";
const EVENT_NAME = "sazon:favoritos-actualizados";
const EMPTY: MealSummary[] = [];

// Cache del último valor leído: useSyncExternalStore exige que el snapshot
// devuelva la MISMA referencia mientras los datos no cambien.
let lastRaw: string | null = null;
let lastParsed: MealSummary[] = EMPTY;

function getSnapshot(): MealSummary[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return lastParsed;
  }
  if (raw !== lastRaw) {
    lastRaw = raw;
    try {
      lastParsed = raw ? (JSON.parse(raw) as MealSummary[]) : EMPTY;
    } catch {
      lastParsed = EMPTY;
    }
  }
  return lastParsed;
}

// En el servidor no existe localStorage: devolvemos null para saber que aún no hay datos.
const getServerSnapshot = () => null;

function subscribe(onChange: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) onChange();
  };
  window.addEventListener(EVENT_NAME, onChange); // cambios en esta pestaña
  window.addEventListener("storage", onStorage); // cambios en otras pestañas
  return () => {
    window.removeEventListener(EVENT_NAME, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function write(list: MealSummary[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Almacenamiento lleno o bloqueado (modo privado): ignoramos.
  }
  window.dispatchEvent(new Event(EVENT_NAME));
}

/**
 * Favoritos persistidos en localStorage y sincronizados entre todos los
 * componentes (Navbar, tarjetas, página de favoritos) y entre pestañas.
 */
export function useFavorites() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const favorites = snapshot ?? EMPTY;
  const ready = snapshot !== null;

  const isFavorite = useCallback(
    (id: string) => favorites.some((f) => f.id === id),
    [favorites],
  );

  const toggleFavorite = useCallback((meal: MealSummary) => {
    const current = getSnapshot();
    const exists = current.some((f) => f.id === meal.id);
    write(
      exists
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
          ],
    );
  }, []);

  const clearFavorites = useCallback(() => write([]), []);

  return { favorites, ready, isFavorite, toggleFavorite, clearFavorites };
}
