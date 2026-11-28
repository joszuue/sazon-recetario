import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import RandomMeal from "@/components/RandomMeal";
import { getCategories } from "@/lib/mealdb";
import { categoryEs } from "@/lib/i18n";

/** Server Component asíncrono: consulta TheMealDB en el servidor. */
async function CategoriesPreview() {
  const categories = await getCategories();

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {categories.slice(0, 6).map((c) => (
        <Link
          key={c.id}
          href={`/categorias/${encodeURIComponent(c.name)}`}
          className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-4 ring-1 ring-tinta/5 transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="relative h-20 w-full">
            <Image
              src={c.thumbnail}
              alt=""
              fill
              sizes="160px"
              className="object-contain transition-transform group-hover:scale-110"
            />
          </div>
          <span className="font-semibold group-hover:text-terracota">{categoryEs(c.name)}</span>
        </Link>
      ))}
    </div>
  );
}

function CategoriesFallback() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="skeleton h-32 rounded-2xl" />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero: contenido estático, forma parte del "shell" prerenderizado */}
      <section className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-6">
          <p className="inline-block rounded-full bg-papel px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-oliva">
            Cientos de recetas del mundo
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            ¿Qué cocinamos <span className="italic text-terracota">hoy</span>?
          </h1>
          <p className="max-w-xl text-lg text-tinta-suave">
            Busca platos de todo el mundo, explora por categoría y guarda tus favoritos
            para tenerlos siempre a mano.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/recetas"
              className="rounded-full bg-terracota px-6 py-3 font-semibold text-white shadow-sm hover:bg-terracota-oscuro"
            >
              Buscar recetas
            </Link>
            <Link
              href="/categorias"
              className="rounded-full border border-tinta/20 px-6 py-3 font-semibold hover:bg-papel"
            >
              Ver categorías
            </Link>
          </div>
        </div>
        <ul className="grid grid-cols-3 gap-3 text-center">
          {[
            ["🔎", "Busca", "por nombre del plato"],
            ["🗂️", "Explora", "por categoría"],
            ["❤️", "Guarda", "tus favoritas"],
          ].map(([icon, title, text]) => (
            <li key={title} className="rounded-2xl bg-papel p-4 sm:p-6">
              <span className="text-3xl" aria-hidden="true">{icon}</span>
              <p className="mt-2 font-display text-lg font-semibold">{title}</p>
              <p className="text-xs text-tinta-suave sm:text-sm">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Client Component: useState + useEffect contra /api/recetas/aleatoria */}
      <RandomMeal />

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold">Categorías populares</h2>
          <Link href="/categorias" className="whitespace-nowrap text-sm font-semibold text-terracota hover:underline">
            Ver todas →
          </Link>
        </div>
        {/* Streaming: el resto de la página se muestra mientras llegan los datos */}
        <Suspense fallback={<CategoriesFallback />}>
          <CategoriesPreview />
        </Suspense>
      </section>
    </div>
  );
}
