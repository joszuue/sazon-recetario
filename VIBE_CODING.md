# 🤖 Proceso de Vibe Coding: Sazón

Este documento registra cómo construí **Sazón** con un asistente de IA (**Claude**) como copiloto. Recoge los prompts principales, las iteraciones, las decisiones técnicas y los problemas que aparecieron por el camino.

> **Mi rol:** definir el producto y la arquitectura, escribir los prompts, revisar cada archivo generado, ejecutar `lint` / `build` / pruebas y pedir correcciones.
> **Rol de la IA:** generar la estructura, los componentes, los estilos y la documentación, y proponer soluciones a los errores.

---

## 1. Concepción del proyecto

**Prompt inicial (resumen):**

> "Necesito desarrollar una aplicación web con Next.js 16 o superior, App Router y TypeScript, usando Vibe Coding. Requisitos: mínimo 4 rutas, consumo de una API mediante Route Handlers, Server y Client Components, `useState` y `useEffect`, diseño responsive, loading UI y error UI, variables en `.env.local`, despliegue en Vercel y repositorio en GitHub. Primero trabaja en el código y luego hacemos lo de GitHub."

**Decisiones de producto tomadas con la IA:**

| Decisión | Alternativas evaluadas | Motivo |
|---|---|---|
| Temática: recetario | Clima, películas, Pokédex | Datos visuales y variados, y permite un caso de uso real (favoritos) |
| API: **TheMealDB** | Spoonacular, Edamam | Gratis, sin registro, con clave pública `1` que igual se gestiona por `.env` |
| Estilos: **Tailwind CSS 4** | CSS Modules | Viene integrado en `create-next-app` y permite iterar el diseño rápido |
| Favoritos en **localStorage** | Supabase | No hace falta autenticación para el alcance del proyecto |

---

## 2. Prompts principales e iteraciones

### Iteración 1: estructura y capa de datos

> "Crea el proyecto con `create-next-app` (TypeScript, Tailwind, ESLint, App Router, carpeta `src`). Luego escribe un cliente para TheMealDB en `src/lib/mealdb.ts` que solo corra en el servidor, lea la URL y la clave desde variables de entorno y convierta la respuesta cruda (`strIngredient1..20`, `strMeasure1..20`) a tipos limpios de TypeScript."

**Resultado:** `types.ts`, `mealdb.ts` (con `import "server-only"` y una clase `MealDbError`) e `i18n.ts` para mostrar categorías y regiones en español.

**Revisión manual:** las instrucciones de la API vienen como un bloque de texto con líneas tipo `STEP 1`. Pedí que se dividieran en pasos y que se quitaran esos prefijos. La IA añadió una expresión regular que limpia `STEP 1`, `1.` y `1)`.

### Iteración 2: layout, diseño y navegación

> "Diseña un layout con una paleta cálida de cocina (crema, terracota, oliva), tipografía serif para títulos, una navbar sticky con menú hamburguesa en móvil, un indicador de la ruta activa y un contador de favoritos."

**Resultado:** paleta definida en `@theme` (Tailwind 4), las fuentes Fraunces + Inter y el componente `Navbar`.

### Iteración 3: componentes reutilizables

> "Crea una `MealCard` que funcione en Server Components; solo el botón de favorito debe ser cliente. Agrega skeletons de carga y un componente `ErrorState` con botón de reintentar."

**Decisión clave:** la tarjeta **no** lleva `"use client"`. Solo `FavoriteButton` se hidrata, lo que reduce el JavaScript enviado al navegador.

### Iteración 4: Route Handlers

> "Crea Route Handlers en `/api/recetas` (búsqueda y filtro por categoría), `/api/recetas/[id]`, `/api/recetas/aleatoria` y `/api/categorias`. Deben responder `{ data, error? }`, usar códigos HTTP correctos y no exponer la API externa."

### Iteración 5: páginas

> "Implementa las páginas: inicio (hero + receta sorpresa + categorías con Suspense), buscador en tiempo real con debounce, detalle de receta, categorías, recetas por categoría, favoritos y acerca. Usa Server Components donde se pueda y Client Components donde haya interacción."

**Uso de hooks:**
- `SearchRecipes`: 3 `useEffect` (debounce, sincronizar `?q=` en la URL, petición con `AbortController` para cancelar búsquedas viejas).
- `RandomMeal`: `useEffect` que depende de un contador `nonce`; el botón "Otra receta" lo incrementa.
- `IngredientChecklist`: `useState` con un `Set` de ingredientes marcados.

### Iteración 6: loading y error UI

> "Agrega `loading.tsx` con skeletons por segmento, `error.tsx`, `global-error.tsx` y `not-found.tsx` personalizados para recetas y categorías inexistentes."

### Iteración 7: validación, corrección y pulido

Ejecuté `tsc`, `eslint` y `next build`, y probé todas las rutas con un **servidor simulado de TheMealDB** (más abajo explico por qué). Los errores encontrados están en la sección 4.

### Iteración 8: documentación

> "Escribe el README con instalación, uso, variables de entorno y despliegue, un `.env.example` documentado y este `VIBE_CODING.md`."

---

## 3. Decisiones técnicas

1. **Proxy con Route Handlers.** El navegador nunca llama a TheMealDB directamente. Así la clave queda en el servidor, la respuesta llega normalizada y se pueden añadir cabeceras `Cache-Control`.
2. **`server-only` en `mealdb.ts`.** Si un Client Component importa ese archivo por error, el build falla. Es una garantía de que las variables de entorno no se filtran.
3. **Cache Components (por defecto en Next 16).** El contenido estático (hero, encabezados) se prerenderiza y los datos de la API llegan por *streaming* dentro de `<Suspense>` / `loading.tsx` (Partial Prerendering).
4. **`React.cache()` en el detalle.** `generateMetadata` y la página piden la misma receta; `cache()` evita hacer dos peticiones.
5. **`useSyncExternalStore` para favoritos.** Mantiene sincronizados la Navbar, las tarjetas y la página de favoritos, incluso entre pestañas (evento `storage`).
6. **Accesibilidad.** Uso `aria-pressed` en el botón de favorito, `aria-expanded` en el menú, `role="status"` en los skeletons, `role="alert"` en los errores y `aria-live` en los resultados de búsqueda.

---

## 4. Desafíos y cómo se resolvieron con la IA

### 4.1 Next.js 16 no es "el Next.js que la IA conoce"
`create-next-app` generó un `AGENTS.md` que advierte que esta versión trae cambios incompatibles. Le pedí a la IA que **leyera la documentación incluida en `node_modules/next/dist/docs/`** antes de escribir código. Así descubrimos que:
- `error.tsx` ahora recibe `retry()` en lugar del antiguo `reset()`, y `error` llega como `unknown`.
- `params` y `searchParams` son **Promesas**, y existen los helpers globales `PageProps<"/ruta">`, `LayoutProps` y `RouteContext` (generados con `next typegen`).
- Cache Components y Partial Prefetching vienen activados por defecto.

### 4.2 Error de build: `usePathname()` fuera de `<Suspense>`
```
Error: Route "/categorias/[nombre]": Next.js encountered URL data `usePathname()`
in a Client Component outside of `<Suspense>`.
```
**Causa:** con Cache Components, la ruta actual es un dato de tiempo de ejecución y bloquea el prerender del layout.
**Solución propuesta por la IA:** separar la Navbar en `NavbarView` (presentación) y `Navbar` (lee `usePathname`), y envolverla en `<Suspense fallback={<NavbarView pathname={null} />}>`. La versión prerenderizada muestra el menú sin el enlace activo y se completa al hidratar.

### 4.3 ESLint: `react-hooks/set-state-in-effect`
La primera versión del hook de favoritos y el cierre del menú móvil llamaban a `setState` directamente dentro de `useEffect`. La nueva regla del React Compiler lo marca como error porque provoca renders en cascada.
**Solución:**
- Favoritos: reescribir el hook con `useSyncExternalStore`, la API recomendada para suscribirse a fuentes externas como `localStorage`. Hubo que cachear el snapshot para devolver siempre la misma referencia si los datos no cambian.
- Menú móvil: cerrarlo en el `onClick` de cada enlace en vez de "reaccionar" al cambio de ruta.

### 4.4 Error de TypeScript con `Response.json<T>()`
La IA generó `Response.json<ApiResponse<T>>(...)`, pero en esta versión de las definiciones de TypeScript `Response.json` no es genérico (`TS2558`). Lo resolvimos con un helper tipado `jsonResponse<T>()` en `src/lib/api.ts`.

### 4.5 Fuentes de Google bloqueadas en el entorno de build
`next/font/google` descarga las fuentes durante el build y el entorno de desarrollo no tenía acceso a `fonts.googleapis.com`. Cambiamos a **Fontsource** (`@fontsource-variable/fraunces` e `inter`), que instala las fuentes como paquetes npm. Además, así no hay dependencia de red en el build.

### 4.6 Probar sin acceso a la API real
El entorno donde se generó el código no podía conectarse a TheMealDB. Como la URL base se lee de `MEALDB_API_BASE_URL`, la IA levantó un **servidor simulado** que imitaba los endpoints. Con él se probaron:
- todas las páginas (200) y una ruta inexistente (404);
- `/api/recetas/999` (404 con mensaje) y un fallo de la API externa (502);
- receta inexistente y categoría vacía: se muestran los `not-found.tsx` personalizados;
- con el servidor apagado: aparece `error.tsx` en las páginas de servidor y `ErrorState` con "Intentar de nuevo" en el buscador;
- agregar un favorito desde el buscador: aparece en `/favoritos` con su filtro de categoría.

Esto confirmó, de paso, que la configuración por variables de entorno funciona.

### 4.7 Ajustes visuales tras revisar capturas
Revisé capturas en escritorio (1280 px) y móvil (390 px) y pedí dos ajustes: limitar el ancho del video embebido (ocupaba toda la pantalla) y evitar que "Ver todas →" se partiera en dos líneas en móvil.

---

## 5. Reflexión

- **Lo que más aportó la IA:** velocidad para generar componentes completos y accesibles, y para diagnosticar errores nuevos de Next 16 a partir de los mensajes del build y de la documentación local.
- **Dónde fue imprescindible revisar:** la IA partía de APIs antiguas (`reset`, `Response.json<T>`, `setState` en efectos). Validar con `tsc`, `eslint` y `next build` después de cada iteración fue clave para detectarlo.
- **Aprendizaje:** el Vibe Coding funciona mejor con prompts concretos (qué archivo, qué responsabilidad, qué restricciones) y un ciclo corto de *generar → validar → corregir → commit*. El historial de commits del repositorio refleja ese ciclo.
