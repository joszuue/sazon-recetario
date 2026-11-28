import { connection } from "next/server";
import { getCategories } from "@/lib/mealdb";
import type { Category } from "@/lib/types";
import { jsonResponse } from "@/lib/api";

/** GET /api/categorias → listado de categorías disponibles. */
export async function GET() {
  await connection();

  try {
    const data = await getCategories();
    return jsonResponse<Category[]>(
      { data },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
    );
  } catch (err) {
    console.error("[api/categorias]", err);
    return jsonResponse(
      { data: [], error: "No pudimos cargar las categorías." },
      { status: 502 },
    );
  }
}
