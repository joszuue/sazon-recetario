export default function LoadingCategorias() {
  return (
    <div className="space-y-8" role="status" aria-label="Cargando categorías">
      <div className="space-y-2">
        <div className="skeleton h-12 w-64 rounded" />
        <div className="skeleton h-4 w-96 max-w-full rounded" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="skeleton h-32 rounded-2xl" />
        ))}
      </div>
      <span className="sr-only">Cargando…</span>
    </div>
  );
}
