import { connection } from "next/server";
import { getRandomMeal } from "@/lib/mealdb";
import type { Meal } from "@/lib/types";
import { jsonResponse } from "@/lib/api";

/** GET /api/recetas/aleatoria → una receta distinta en cada petición. */
export async function GET() {
  // Marcamos la ruta como dinámica: nunca debe prerenderizarse ni cachearse.
  await connection();

  try {
    const data = await getRandomMeal();
    return jsonResponse<Meal>(
      { data },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    console.error("[api/recetas/aleatoria]", err);
    return jsonResponse(
      { data: null, error: "No pudimos obtener una receta sorpresa." },
      { status: 502 },
    );
  }
}
