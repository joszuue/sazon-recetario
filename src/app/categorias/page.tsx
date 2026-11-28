import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCategories } from "@/lib/mealdb";
import { categoryEs } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Categorías",
  description: "Explora recetas agrupadas por tipo de plato.",
};

/** Server Component: los datos se obtienen en el servidor y llegan como HTML. */
export default async function CategoriasPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Categorías</h1>
        <p className="text-tinta-suave">
          {categories.length} tipos de platos para inspirarte. Elige uno para ver sus recetas.
        </p>
      </header>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <li key={c.id}>
            <Link
              href={`/categorias/${encodeURIComponent(c.name)}`}
              className="group flex h-full gap-4 rounded-2xl bg-white p-5 ring-1 ring-tinta/5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-24 w-24 shrink-0 rounded-xl bg-papel">
                <Image
                  src={c.thumbnail}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-contain p-2 transition-transform group-hover:scale-110"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <h2 className="font-display text-xl font-semibold group-hover:text-terracota">
                  {categoryEs(c.name)}
                </h2>
                <p className="line-clamp-3 text-sm text-tinta-suave">{c.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
