import "server-only";
import type { Category, Ingredient, Meal, MealSummary } from "./types";

/**
 * Cliente de TheMealDB (https://www.themealdb.com/api.php).
 * Solo se ejecuta en el servidor: la clave de la API se lee de las variables
 * de entorno (.env.local) y nunca llega al navegador.
 */

const BASE_URL =
  process.env.MEALDB_API_BASE_URL ?? "https://www.themealdb.com/api/json/v1";
const API_KEY = process.env.MEALDB_API_KEY ?? "1"; // "1" = clave pública de pruebas

export class MealDbError extends Error {
  constructor(
    message: string,
    public status?: number,
  ) {
    super(message);
    this.name = "MealDbError";
  }
}

// --- Tipos crudos de la API externa -----------------------------------------

type RawMeal = Record<string, string | null> & {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

interface RawCategory {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

// --- Utilidades --------------------------------------------------------------

async function request<T>(endpoint: string, params: Record<string, string> = {}) {
  const url = new URL(`${BASE_URL}/${API_KEY}/${endpoint}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  let res: Response;
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  } catch (err) {
    throw new MealDbError(
      `No se pudo conectar con TheMealDB (${(err as Error).message})`,
    );
  }

  if (!res.ok) {
    throw new MealDbError(`TheMealDB respondió con ${res.status}`, res.status);
  }

  return (await res.json()) as T;
}

function clean(value: string | null | undefined) {
  return value?.trim() || undefined;
}

function toSummary(raw: RawMeal): MealSummary {
  return {
    id: raw.idMeal,
    name: raw.strMeal,
    thumbnail: raw.strMealThumb,
    category: clean(raw.strCategory),
    area: clean(raw.strArea),
  };
}

function toMeal(raw: RawMeal): Meal {
  // La API expone strIngredient1..20 y strMeasure1..20 como campos sueltos.
  const ingredients: Ingredient[] = [];
  for (let i = 1; i <= 20; i++) {
    const name = clean(raw[`strIngredient${i}`]);
    if (name) {
      ingredients.push({ name, measure: clean(raw[`strMeasure${i}`]) ?? "" });
    }
  }

  const instructions = (raw.strInstructions ?? "")
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*(step\s*\d+[:.)-]?|\d+[.)-])\s*/i, "").trim())
    .filter((line) => line.length > 3);

  return {
    ...toSummary(raw),
    instructions,
    ingredients,
    tags: (raw.strTags ?? "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    youtube: clean(raw.strYoutube),
    source: clean(raw.strSource),
  };
}

// --- API pública -------------------------------------------------------------

export async function getCategories(): Promise<Category[]> {
  const data = await request<{ categories: RawCategory[] | null }>("categories.php");
  return (data.categories ?? []).map((c) => ({
    id: c.idCategory,
    name: c.strCategory,
    thumbnail: c.strCategoryThumb,
    description: c.strCategoryDescription,
  }));
}

export async function getMealsByCategory(category: string): Promise<MealSummary[]> {
  const data = await request<{ meals: RawMeal[] | null }>("filter.php", { c: category });
  return (data.meals ?? []).map((m) => ({ ...toSummary(m), category }));
}

export async function searchMeals(query: string): Promise<MealSummary[]> {
  const data = await request<{ meals: RawMeal[] | null }>("search.php", { s: query });
  return (data.meals ?? []).map(toSummary);
}

export async function getMealById(id: string): Promise<Meal | null> {
  if (!/^\d+$/.test(id)) return null;
  const data = await request<{ meals: RawMeal[] | null }>("lookup.php", { i: id });
  const raw = data.meals?.[0];
  return raw ? toMeal(raw) : null;
}

export async function getRandomMeal(): Promise<Meal> {
  const data = await request<{ meals: RawMeal[] | null }>("random.php");
  const raw = data.meals?.[0];
  if (!raw) throw new MealDbError("La API no devolvió ninguna receta aleatoria");
  return toMeal(raw);
}
