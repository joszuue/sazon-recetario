import { getMealById } from "@/lib/mealdb";
import type { Meal } from "@/lib/types";
import { jsonResponse } from "@/lib/api";

/** GET /api/recetas/:id → detalle completo de una receta. */
export async function GET(_request: Request, ctx: RouteContext<"/api/recetas/[id]">) {
  const { id } = await ctx.params;

  try {
    const meal = await getMealById(id);
    if (!meal) {
      return jsonResponse(
        { data: null, error: `No existe una receta con id ${id}.` },
        { status: 404 },
      );
    }
    return jsonResponse<Meal>({ data: meal });
  } catch (err) {
    console.error("[api/recetas/:id]", err);
    return jsonResponse(
      { data: null, error: "No pudimos consultar la receta." },
      { status: 502 },
    );
  }
}
