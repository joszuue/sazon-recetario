export default function Footer() {
  return (
    <footer className="border-t border-tinta/10 bg-papel/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-tinta-suave sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          <span className="font-display font-semibold text-tinta">Sazón</span> · Cocinado
          con pasión y la magia del <span className="font-medium text-tinta">Vibe Coding</span> por{" "}
          <span className="font-semibold text-terracota">Denis Josué Vásquez Rodríguez</span>
        </p>
        <p>
          Datos de{" "}
          <a
            href="https://www.themealdb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-terracota/50 underline-offset-2 hover:text-terracota"
          >
            TheMealDB
          </a>
        </p>
      </div>
    </footer>
  );
}
