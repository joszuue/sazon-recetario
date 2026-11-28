"use client";

import "./globals.css";

/** Captura errores del layout raíz; debe incluir sus propias etiquetas <html> y <body>. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="es">
      <body className="grid min-h-screen place-items-center bg-crema p-6 font-sans text-tinta">
        <div className="max-w-md space-y-4 text-center">
          <p className="text-5xl" aria-hidden="true">🔥</p>
          <h1 className="text-2xl font-semibold">La aplicación tuvo un problema inesperado</h1>
          <button
            type="button"
            onClick={retry}
            className="rounded-full bg-terracota px-5 py-2.5 font-semibold text-white"
          >
            Recargar
          </button>
        </div>
      </body>
    </html>
  );
}
