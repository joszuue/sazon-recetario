export default function LoadingReceta() {
  return (
    <div className="space-y-10" role="status" aria-label="Cargando receta">
      <div className="skeleton h-4 w-40 rounded" />
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="skeleton aspect-square rounded-3xl" />
        <div className="space-y-4">
          <div className="skeleton h-6 w-1/3 rounded-full" />
          <div className="skeleton h-12 w-3/4 rounded" />
          <div className="skeleton h-12 w-1/2 rounded" />
          <div className="skeleton h-10 w-48 rounded-full" />
        </div>
      </div>
      <span className="sr-only">Cargando receta…</span>
    </div>
  );
}
