import Link from "next/link";

export default function CategoriaNoEncontrada() {
  return (
    <div className="mx-auto max-w-lg space-y-4 py-16 text-center">
      <p className="text-6xl" aria-hidden="true">🧺</p>
      <h1 className="font-display text-3xl font-semibold">Categoría vacía</h1>
      <p className="text-tinta-suave">No encontramos recetas en esta categoría.</p>
      <Link
        href="/categorias"
        className="inline-block rounded-full bg-terracota px-5 py-2.5 font-semibold text-white hover:bg-terracota-oscuro"
      >
        Ver todas las categorías
      </Link>
    </div>
  );
}
