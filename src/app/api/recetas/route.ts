import type { NextRequest } from "next/server";
import { MealDbError, getMealsByCategory, searchMeals } from "@/lib/mealdb";
import type { MealSummary } from "@/lib/types";
import { jsonResponse } from "@/lib/api";

/**
 * GET /api/recetas?q=pollo        → búsqueda por nombre
 * GET /api/recetas?categoria=Beef → recetas de una categoría
 *
 * Actúa como proxy hacia TheMealDB: el cliente nunca conoce la URL ni la clave
 * de la API externa, y nosotros normalizamos la respuesta.
 */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  const categoria = request.nextUrl.searchParams.get("categoria")?.trim();

  if (q.length > 60) {
    return jsonResponse<MealSummary[]>(
      { data: [], error: "La búsqueda es demasiado larga (máx. 60 caracteres)." },
      { status: 400 },
    );
  }

  try {
    const data = categoria ? await getMealsByCategory(categoria) : await searchMeals(q);
    return jsonResponse<MealSummary[]>(
      { data },
      { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    );
  } catch (err) {
    const status = err instanceof MealDbError ? 502 : 500;
    console.error("[api/recetas]", err);
    return jsonResponse<MealSummary[]>(
      { data: [], error: "No pudimos consultar las recetas. Inténtalo más tarde." },
      { status },
    );
  }
}
