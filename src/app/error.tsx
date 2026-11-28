"use client"; // Los error boundaries deben ser Client Components

import Link from "next/link";
import { useEffect } from "react";
import ErrorState from "@/components/ErrorState";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Aquí se podría enviar el error a un servicio de monitoreo (Sentry, etc.).
    console.error(error);
  }, [error]);

  const digest = error instanceof Error && "digest" in error ? String(error.digest) : null;

  return (
    <div className="space-y-6 py-12">
      <ErrorState
        message="No pudimos cargar esta página. Puede que el servicio de recetas no esté disponible en este momento."
        onRetry={retry}
      />
      <p className="text-center text-sm text-tinta-suave">
        <Link href="/" className="font-semibold text-terracota hover:underline">
          Volver al inicio
        </Link>
        {digest && <span className="block pt-2 font-mono text-xs">Código: {digest}</span>}
      </p>
    </div>
  );
}
