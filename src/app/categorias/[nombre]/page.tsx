import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MealCard from "@/components/MealCard";
import { getMealsByCategory } from "@/lib/mealdb";
import { categoryEs } from "@/lib/i18n";

export async function generateMetadata(
  props: PageProps<"/categorias/[nombre]">,
): Promise<Metadata> {
  const { nombre } = await props.params;
  return { title: `Recetas de ${categoryEs(decodeURIComponent(nombre)).toLowerCase()}` };
}

export default async function CategoriaPage(props: PageProps<"/categorias/[nombre]">) {
  const { nombre } = await props.params;
  const category = decodeURIComponent(nombre);
  const meals = await getMealsByCategory(category);

  if (meals.length === 0) notFound();

  return (
    <div className="space-y-8">
      <Link href="/categorias" className="text-sm font-semibold text-tinta-suave hover:text-terracota">
        ← Todas las categorías
      </Link>
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-oliva">Categoría</p>
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">{categoryEs(category)}</h1>
        <p className="text-tinta-suave">{meals.length} recetas</p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {meals.map((meal, i) => (
          <MealCard key={meal.id} meal={meal} priority={i < 4} />
        ))}
      </div>
    </div>
  );
}
