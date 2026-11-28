interface Props {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export default function ErrorState({
  title = "Algo se quemó en la cocina",
  message,
  onRetry,
}: Props) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-2xl border border-terracota/20 bg-white p-8 text-center"
    >
      <span className="text-5xl" aria-hidden="true">🍳</span>
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <p className="text-tinta-suave">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-full bg-terracota px-5 py-2.5 text-sm font-semibold text-white hover:bg-terracota-oscuro"
        >
          Intentar de nuevo
        </button>
      )}
    </div>
  );
}
