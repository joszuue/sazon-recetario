"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { ApiResponse, Meal } from "@/lib/types";
import { areaEs, categoryEs } from "@/lib/i18n";
import { Spinner } from "./Skeletons";

type Status = "loading" | "success" | "error";

/**
 * "Receta sorpresa": Client Component que consume nuestro Route Handler
 * /api/recetas/aleatoria con useEffect y guarda el resultado con useState.
 */
export default function RandomMeal() {
  const [meal, setMeal] = useState<Meal | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState("");
  const [nonce, setNonce] = useState(0); // cambia para pedir otra receta

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setStatus("loading");
      try {
        const res = await fetch("/api/recetas/aleatoria", { signal: controller.signal });
        const json = (await res.json()) as ApiResponse<Meal | null>;
        if (!res.ok || !json.data) throw new Error(json.error ?? "Error desconocido");
        setMeal(json.data);
        setStatus("success");
      } catch (err) {
        if (controller.signal.aborted) return;
        setError((err as Error).message);
        setStatus("error");
      }
    }

    load();
    return () => controller.abort();
  }, [nonce]);

  const another = useCallback(() => setNonce((n) => n + 1), []);

  return (
    <section className="overflow-hidden rounded-3xl bg-tinta text-crema shadow-xl">
      <div className="grid md:grid-cols-2">
        <div className="relative aspect-[4/3] bg-tinta-suave/30 md:aspect-auto md:min-h-[360px]">
          {meal && (
            <Image
              src={meal.thumbnail}
              alt={meal.name}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className={`object-cover transition-opacity duration-500 ${
                status === "loading" ? "opacity-40" : "opacity-100"
              }`}
            />
          )}
          {status === "loading" && (
            <div className="absolute inset-0 grid place-items-center">
              <div className="rounded-full bg-crema px-4 py-2">
                <Spinner label="Eligiendo un plato…" />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-mostaza">
            Receta sorpresa
          </p>

          {status === "error" ? (
            <>
              <h2 className="font-display text-2xl font-semibold">No pudimos elegir un plato</h2>
              <p className="text-crema/70">{error}</p>
            </>
          ) : meal ? (
            <>
              <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
                {meal.name}
              </h2>
              <p className="text-sm text-crema/70">
                {[categoryEs(meal.category), areaEs(meal.area)].filter(Boolean).join(" · ")} ·{" "}
                {meal.ingredients.length} ingredientes
              </p>
              <p className="line-clamp-3 text-crema/80">{meal.instructions[0]}</p>
            </>
          ) : (
            <div className="space-y-3">
              <div className="h-8 w-3/4 rounded bg-crema/10" />
              <div className="h-4 w-1/2 rounded bg-crema/10" />
            </div>
          )}

          <div className="mt-2 flex flex-wrap gap-3">
            {meal && status === "success" && (
              <Link
                href={`/recetas/${meal.id}`}
                className="rounded-full bg-terracota px-5 py-2.5 text-sm font-semibold text-white hover:bg-terracota-oscuro"
              >
                Ver receta
              </Link>
            )}
            <button
              type="button"
              onClick={another}
              disabled={status === "loading"}
              className="rounded-full border border-crema/30 px-5 py-2.5 text-sm font-semibold hover:bg-crema/10 disabled:opacity-50"
            >
              🎲 Otra receta
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
