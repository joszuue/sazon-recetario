# 🍲 Sazón · Recetario del mundo

Aplicación web hecha con **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4** para buscar recetas de todo el mundo, explorarlas por categoría, descubrir un plato al azar y guardar favoritas.

Se desarrolló con la metodología de **Vibe Coding**: la IA hizo de copiloto y yo dirigí, validé e iteré el código. Todo el proceso está en [`VIBE_CODING.md`](./VIBE_CODING.md).

🔗 **Demo en producción:** https://TU-PROYECTO.vercel.app  <!-- reemplazar tras el despliegue -->

---

## ✨ Funcionalidades

| Ruta | Qué hace | Tipo de renderizado |
|---|---|---|
| `/` | Inicio con hero, **receta sorpresa** y categorías destacadas | Server Component + Client Component (`RandomMeal`) |
| `/recetas` | Buscador con resultados mientras escribes (debounce de 400 ms) y `?q=` en la URL | Client Component (`useState` / `useEffect`) |
| `/recetas/[id]` | Detalle: ingredientes con checklist, pasos numerados y video | Server Component + Client Components |
| `/categorias` | Listado de categorías | Server Component asíncrono |
| `/categorias/[nombre]` | Recetas de una categoría | Server Component asíncrono |
| `/favoritos` | Favoritos guardados en `localStorage`, con filtro por categoría | Client Component |
| `/acerca` | Información del proyecto y del stack | Estática (prerenderizada) |

### API interna (Route Handlers)

La app no llama directamente a TheMealDB desde el navegador. Pasa por estos endpoints propios, que ocultan la clave y normalizan los datos:

| Endpoint | Descripción |
|---|---|
| `GET /api/recetas?q=chicken` | Busca recetas por nombre |
| `GET /api/recetas?categoria=Beef` | Recetas de una categoría |
| `GET /api/recetas/[id]` | Detalle de una receta (404 si no existe) |
| `GET /api/recetas/aleatoria` | Receta aleatoria (sin caché) |
| `GET /api/categorias` | Listado de categorías |

Todas responden con la forma `{ data, error? }` y usan el código HTTP correcto (400, 404, 502).

### Requisitos técnicos cubiertos

- ✅ **Next.js 16 + App Router**, con Cache Components y Partial Prefetching
- ✅ **TypeScript** estricto
- ✅ **Tailwind CSS 4** con paleta propia en `@theme`
- ✅ **7 páginas** + 4 Route Handlers
- ✅ **Server Components** (`/categorias`, `/recetas/[id]`, inicio) y **Client Components** (`Navbar`, `SearchRecipes`, `RandomMeal`, `FavoriteButton`, `IngredientChecklist`, `FavoritesList`)
- ✅ **`useState` y `useEffect`**: búsqueda con debounce y cancelación (`AbortController`), receta sorpresa, menú móvil, checklist
- ✅ **Diseño responsive**: menú hamburguesa y rejillas que pasan de 1 a 4 columnas según el ancho
- ✅ **Loading UI**: `loading.tsx` por segmento, `<Suspense>` con skeletons y spinners
- ✅ **Error UI**: `error.tsx`, `global-error.tsx`, `not-found.tsx` por ruta y estados de error con "Intentar de nuevo" en los componentes cliente
- ✅ **Variables de entorno** en `.env.local` (plantilla en `.env.example`)

---

## 🚀 Instalación y uso local

**Requisitos:** Node.js 20.9 o superior y npm.

```bash
# 1. Clonar el repositorio
git clone https://github.com/joszuue/sazon-recetario.git
cd sazon-recetario

# 2. Instalar dependencias
npm install

# 3. Crear las variables de entorno
cp .env.example .env.local     # En Windows (PowerShell): copy .env.example .env.local

# 4. Levantar el servidor de desarrollo
npm run dev
```

Abre <http://localhost:3000>.

### Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Sirve el build de producción |
| `npm run lint` | ESLint (reglas de Next.js y React Hooks) |

### Variables de entorno

| Variable | Obligatoria | Por defecto | Descripción |
|---|---|---|---|
| `MEALDB_API_BASE_URL` | No | `https://www.themealdb.com/api/json/v1` | URL base de TheMealDB |
| `MEALDB_API_KEY` | No | `1` | Clave de la API (`1` = clave pública de desarrollo) |

Las dos variables se leen **solo en el servidor** (`src/lib/mealdb.ts` importa `server-only`), así que nunca llegan al bundle del navegador.

---

## ☁️ Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En [vercel.com/new](https://vercel.com/new), importa el repositorio. Vercel detecta Next.js automáticamente.
3. En **Settings → Environment Variables**, agrega `MEALDB_API_BASE_URL` y `MEALDB_API_KEY` con los valores de `.env.example`.
4. Pulsa **Deploy**. Cada `git push` a `main` vuelve a desplegar la app.

---

## 🗂️ Estructura del proyecto

```
src/
├── app/
│   ├── api/                    # Route Handlers (proxy hacia TheMealDB)
│   │   ├── categorias/route.ts
│   │   └── recetas/
│   │       ├── route.ts
│   │       ├── [id]/route.ts
│   │       └── aleatoria/route.ts
│   ├── recetas/                # /recetas y /recetas/[id] (+ loading / not-found)
│   ├── categorias/             # /categorias y /categorias/[nombre]
│   ├── favoritos/
│   ├── acerca/
│   ├── layout.tsx              # Layout raíz (Navbar + Footer)
│   ├── page.tsx                # Inicio
│   ├── loading.tsx · error.tsx · global-error.tsx · not-found.tsx
│   └── globals.css             # Tailwind + paleta (@theme)
├── components/                 # UI (Server y Client Components)
├── hooks/useFavorites.ts       # Favoritos en localStorage (useSyncExternalStore)
└── lib/
    ├── mealdb.ts               # Cliente de la API externa (server-only)
    ├── types.ts                # Tipos compartidos
    ├── api.ts                  # Helper de respuestas JSON tipadas
    └── i18n.ts                 # Traducción de categorías y regiones
```

---

## 🙏 Créditos

- Datos e imágenes: [TheMealDB](https://www.themealdb.com) (el contenido de las recetas está en inglés).
- Tipografías: Fraunces e Inter, vía [Fontsource](https://fontsource.org).
