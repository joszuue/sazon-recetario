"use client";

import { useEffect, useState } from "react";
import type { ApiResponse, MealSummary } from "@/lib/types";
import MealCard from "./MealCard";
import ErrorState from "./ErrorState";
import { GridSkeleton } from "./Skeletons";

const SUGERENCIAS = ["chicken", "pasta", "cake", "soup", "beef", "rice"];

type Status = "idle" | "loading" | "success" | "error";

export default function SearchRecipes({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [debounced, setDebounced] = useState(initialQuery);
  const [results, setResults] = useState<MealSummary[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  // 1) Debounce: esperamos 400 ms desde la última tecla antes de buscar.
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 400);
    return () => clearTimeout(t);
  }, [query]);

  // 2) Mantener la URL sincronizada (?q=) para poder compartir la búsqueda.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (debounced) url.searchParams.set("q", debounced);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }, [debounced]);

  // 3) Llamar a nuestro Route Handler cada vez que cambia la búsqueda.
  useEffect(() => {
    const controller = new AbortController();

    async function search() {
      setStatus("loading");
      setError("");
      try {
        const res = await fetch(`/api/recetas?q=${encodeURIComponent(debounced)}`, {
          signal: controller.signal,
        });
        const json = (await res.json()) as ApiResponse<MealSummary[]>;
        if (!res.ok) throw new Error(json.error ?? `Error ${res.status}`);
        setResults(json.data);
        setStatus("success");
      } catch (err) {
        if (controller.signal.aborted) return; // búsqueda reemplazada por otra
        setError((err as Error).message);
        setStatus("error");
      }
    }

    search();
    return () => controller.abort();
  }, [debounced, retry]);

  return (
    <div className="space-y-8">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          setDebounced(query.trim());
        }}
        className="space-y-3"
      >
        <label htmlFor="buscar" className="sr-only">
          Buscar recetas
        </label>
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-tinta-suave"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            id="buscar"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca un plato en inglés: curry, pie, tacos…"
            autoComplete="off"
            maxLength={60}
            className="w-full rounded-full border border-tinta/15 bg-white py-4 pl-12 pr-4 text-base shadow-sm outline-none transition focus:border-terracota focus:ring-4 focus:ring-terracota/15"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-tinta-suave">Prueba con:</span>
          {SUGERENCIAS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              className={`rounded-full px-3 py-1 transition-colors ${
                query === s ? "bg-oliva text-white" : "bg-papel hover:bg-oliva/15"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </form>

      <div aria-live="polite">
        {status === "loading" || status === "idle" ? (
          <GridSkeleton />
        ) : status === "error" ? (
          <ErrorState message={error} onRetry={() => setRetry((n) => n + 1)} />
        ) : results.length === 0 ? (
          <div className="rounded-2xl bg-papel p-10 text-center">
            <p className="font-display text-xl">
              No encontramos recetas para “{debounced}”.
            </p>
            <p className="mt-2 text-tinta-suave">
              La base de datos está en inglés: intenta con “chicken” en lugar de “pollo”.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-tinta-suave">
              {results.length} {results.length === 1 ? "receta encontrada" : "recetas encontradas"}
              {debounced && <> para “{debounced}”</>}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((meal) => (
                <MealCard key={meal.id} meal={meal} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
