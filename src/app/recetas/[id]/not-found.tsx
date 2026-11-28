import Link from "next/link";

export default function RecetaNoEncontrada() {
  return (
    <div className="mx-auto max-w-lg space-y-4 py-16 text-center">
      <p className="text-6xl" aria-hidden="true">🥄</p>
      <h1 className="font-display text-3xl font-semibold">Esta receta no está en el menú</h1>
      <p className="text-tinta-suave">
        Puede que el enlace esté mal escrito o que la receta ya no exista.
      </p>
      <Link
        href="/recetas"
        className="inline-block rounded-full bg-terracota px-5 py-2.5 font-semibold text-white hover:bg-terracota-oscuro"
      >
        Buscar otra receta
      </Link>
    </div>
  );
}
