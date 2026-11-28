// Tipos compartidos entre servidor y cliente.

export interface Category {
  id: string;
  name: string;
  thumbnail: string;
  description: string;
}

/** Versión resumida de una receta (listados, tarjetas, favoritos). */
export interface MealSummary {
  id: string;
  name: string;
  thumbnail: string;
  category?: string;
  area?: string;
}

export interface Ingredient {
  name: string;
  measure: string;
}

/** Receta completa con ingredientes y pasos. */
export interface Meal extends MealSummary {
  instructions: string[];
  ingredients: Ingredient[];
  tags: string[];
  youtube?: string;
  source?: string;
}

/** Forma de las respuestas de nuestros Route Handlers. */
export interface ApiResponse<T> {
  data: T;
  error?: string;
}
