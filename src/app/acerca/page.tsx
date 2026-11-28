import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acerca del proyecto",
  description: "Cómo está construido Sazón y qué tecnologías utiliza.",
};

const STACK = [
  ["Next.js 16", "App Router, Server Components, Route Handlers y Cache Components."],
  ["TypeScript", "Tipado estricto en datos de la API, componentes y rutas."],
  ["Tailwind CSS 4", "Estilos utilitarios con una paleta propia definida en @theme."],
  ["TheMealDB", "API pública de recetas consumida desde el servidor."],
  ["Vercel", "Despliegue continuo desde la rama main de GitHub."],
];

const ROUTES = [
  ["/", "Inicio con receta sorpresa y categorías destacadas"],
  ["/recetas", "Buscador en tiempo real (Client Component)"],
  ["/recetas/[id]", "Detalle de receta (Server Component + checklist cliente)"],
  ["/categorias", "Listado de categorías (Server Component)"],
  ["/categorias/[nombre]", "Recetas de una categoría"],
  ["/favoritos", "Favoritos guardados en localStorage"],
  ["/api/*", "Route Handlers que hacen de proxy hacia TheMealDB"],
];

/** Página 100 % estática: se prerenderiza en el build. */
export default function AcercaPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-12">
      <header className="space-y-4">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Acerca de Sazón</h1>
        <p className="text-lg text-tinta-suave">
          Sazón es un recetario web desarrollado con la metodología de <strong>Vibe Coding</strong>:
          la IA actuó como copiloto para generar estructura, componentes y estilos, mientras que
          las decisiones de arquitectura, la revisión del código y las correcciones se hicieron
          de forma guiada e iterativa.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold">Tecnologías</h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {STACK.map(([name, desc]) => (
            <div key={name} className="rounded-2xl bg-white p-5 ring-1 ring-tinta/5">
              <dt className="font-display text-lg font-semibold text-terracota">{name}</dt>
              <dd className="mt-1 text-sm text-tinta-suave">{desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold">Rutas de la aplicación</h2>
        <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-tinta/5">
          <table className="w-full text-left text-sm">
            <thead className="bg-papel text-xs uppercase tracking-wider text-tinta-suave">
              <tr>
                <th className="px-5 py-3">Ruta</th>
                <th className="px-5 py-3">Descripción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tinta/5">
              {ROUTES.map(([path, desc]) => (
                <tr key={path}>
                  <td className="whitespace-nowrap px-5 py-3 font-mono text-terracota">{path}</td>
                  <td className="px-5 py-3">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl bg-papel p-6 text-sm text-tinta-suave">
        Las recetas, imágenes y textos provienen de{" "}
        <a
          href="https://www.themealdb.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-terracota underline underline-offset-2"
        >
          TheMealDB
        </a>
        , por eso el contenido de las recetas está en inglés. Las categorías y regiones se
        traducen al español en la interfaz.
      </section>
    </div>
  );
}
