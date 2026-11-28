import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg space-y-4 py-16 text-center">
      <p className="font-display text-8xl font-semibold text-terracota">404</p>
      <h1 className="font-display text-3xl font-semibold">Esta página no está en la carta</h1>
      <p className="text-tinta-suave">La ruta que buscas no existe o fue movida.</p>
      <Link
        href="/"
        className="inline-block rounded-full bg-terracota px-5 py-2.5 font-semibold text-white hover:bg-terracota-oscuro"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
