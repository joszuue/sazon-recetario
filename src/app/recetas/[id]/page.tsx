import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import FavoriteButton from "@/components/FavoriteButton";
import IngredientChecklist from "@/components/IngredientChecklist";
import { getMealById } from "@/lib/mealdb";
import { areaEs, categoryEs } from "@/lib/i18n";

// Deduplica la petición entre generateMetadata y la página.
const getMeal = cache(getMealById);

export async function generateMetadata(props: PageProps<"/recetas/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const meal = await getMeal(id);
  if (!meal) return { title: "Receta no encontrada" };
  return {
    title: meal.name,
    description: `Receta de ${meal.name}: ${meal.ingredients.length} ingredientes y ${meal.instructions.length} pasos.`,
    openGraph: { images: [meal.thumbnail] },
  };
}

function youtubeEmbed(url?: string) {
  const id = url?.match(/[?&]v=([\w-]{11})/)?.[1];
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}

export default async function RecetaPage(props: PageProps<"/recetas/[id]">) {
  const { id } = await props.params;
  const meal = await getMeal(id);

  if (!meal) notFound();

  const video = youtubeEmbed(meal.youtube);

  return (
    <article className="space-y-10">
      <Link href="/recetas" className="text-sm font-semibold text-tinta-suave hover:text-terracota">
        ← Volver a la búsqueda
      </Link>

      <header className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-papel shadow-lg">
          <Image
            src={meal.thumbnail}
            alt={meal.name}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {meal.category && (
              <Link
                href={`/categorias/${encodeURIComponent(meal.category)}`}
                className="rounded-full bg-oliva px-3 py-1 text-xs font-bold uppercase tracking-wider text-white hover:bg-oliva/80"
              >
                {categoryEs(meal.category)}
              </Link>
            )}
            {meal.area && (
              <span className="rounded-full bg-papel px-3 py-1 text-xs font-bold uppercase tracking-wider">
                Cocina {areaEs(meal.area).toLowerCase()}
              </span>
            )}
            {meal.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-tinta/15 px-3 py-1 text-xs">
                #{tag}
              </span>
            ))}
          </div>
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {meal.name}
          </h1>
          <dl className="flex gap-8">
            <div>
              <dt className="text-xs uppercase tracking-wider text-tinta-suave">Ingredientes</dt>
              <dd className="font-display text-3xl font-semibold">{meal.ingredients.length}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-tinta-suave">Pasos</dt>
              <dd className="font-display text-3xl font-semibold">{meal.instructions.length}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-3">
            <FavoriteButton meal={meal} variant="full" />
            {meal.source && (
              <a
                href={meal.source}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-tinta/20 px-5 py-2.5 text-sm font-semibold hover:bg-papel"
              >
                Fuente original ↗
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Ingredientes</h2>
          {/* Client Component: marca ingredientes como listos con useState */}
          <IngredientChecklist ingredients={meal.ingredients} />
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Preparación</h2>
          <ol className="space-y-5">
            {meal.instructions.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-terracota font-display font-semibold text-white">
                  {i + 1}
                </span>
                <p className="pt-1 leading-relaxed text-tinta/90">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {video && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Video</h2>
          <div className="aspect-video max-w-3xl overflow-hidden rounded-2xl bg-tinta">
            <iframe
              src={video}
              title={`Video de ${meal.name}`}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        </section>
      )}
    </article>
  );
}
