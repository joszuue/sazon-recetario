"use client";

import { useState } from "react";
import type { Ingredient } from "@/lib/types";

/** Lista de ingredientes que se pueden ir tachando mientras se cocina. */
export default function IngredientChecklist({ ingredients }: { ingredients: Ingredient[] }) {
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const done = checked.size;
  const total = ingredients.length;

  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-tinta/5">
      <div className="mb-4 space-y-1">
        <div className="flex justify-between text-xs text-tinta-suave">
          <span>
            {done} de {total} listos
          </span>
          {done > 0 && (
            <button type="button" onClick={() => setChecked(new Set())} className="hover:text-terracota">
              Reiniciar
            </button>
          )}
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-papel">
          <div
            className="h-full rounded-full bg-oliva transition-all"
            style={{ width: `${total ? (done / total) * 100 : 0}%` }}
          />
        </div>
      </div>
      <ul className="divide-y divide-tinta/5">
        {ingredients.map((ing, i) => (
          <li key={`${ing.name}-${i}`}>
            <label className="flex cursor-pointer items-center gap-3 py-2.5">
              <input
                type="checkbox"
                checked={checked.has(i)}
                onChange={() => toggle(i)}
                className="h-4 w-4 accent-oliva"
              />
              <span className={`flex-1 ${checked.has(i) ? "text-tinta-suave line-through" : ""}`}>
                {ing.name}
              </span>
              <span className="text-right text-sm text-tinta-suave">{ing.measure}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
