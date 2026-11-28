import type { Metadata } from "next";
import { Suspense } from "react";
import SearchRecipes from "@/components/SearchRecipes";
import { GridSkeleton } from "@/components/Skeletons";

export const metadata: Metadata = {
  title: "Buscar recetas",
  description: "Busca recetas por nombre en una base de datos con cientos de platos.",
};

/** Lee ?q= en el servidor y se lo pasa como valor inicial al buscador (cliente). */
async function SearchWithParams({ searchParams }: { searchParams: PageProps<"/recetas">["searchParams"] }) {
  const { q } = await searchParams;
  const initialQuery = typeof q === "string" ? q : "";
  return <SearchRecipes initialQuery={initialQuery} />;
}

export default function RecetasPage(props: PageProps<"/recetas">) {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Buscar recetas</h1>
        <p className="text-tinta-suave">
          Escribe el nombre de un plato o ingrediente principal. Los resultados aparecen
          mientras escribes.
        </p>
      </header>
      <Suspense fallback={<GridSkeleton />}>
        <SearchWithParams searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
