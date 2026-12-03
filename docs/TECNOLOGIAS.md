# Tecnologías del portfolio

## Lenguajes

| Lenguaje | Dónde se usa |
| --- | --- |
| **TypeScript** | Toda la aplicación (`src/`): componentes, datos, utilidades y tests |
| **TSX (React)** | Componentes de la interfaz (`src/components/`) |
| **CSS** | Hoja única con variables, tema claro/oscuro y estilos de impresión (`src/styles.css`) |
| **JavaScript (ESM)** | Script de medición de calidad (`scripts/quality.mjs`) |
| **HTML** | `index.html`: metadatos, Open Graph y carga de fuentes sin bloquear el primer pintado |

## Stack

| Capa | Tecnología | Por qué |
| --- | --- | --- |
| Interfaz | **React 19** | Componentes y estado local; sin router ni librería de estado, que una sola página no necesita |
| Compilación | **Vite 8** con `@vitejs/plugin-react` | Arranque instantáneo en desarrollo y build optimizada; `base` ajustada a GitHub Pages |
| Tipos | **TypeScript 7** | Comprobación en `npm run build` (`tsc --noEmit`) antes de compilar |
| Idiomas | i18n propio (`src/i18n.ts`) | `t('Español', 'English')` en la interfaz y traducción del contenido por clave en `src/data/en.ts`; sin dependencias |
| Estilos | CSS propio | Variables para los dos temas, `content-visibility` para pintar solo lo visible y hoja de impresión para el CV |
| Datos externos | API pública de GitHub | Fecha del último cambio de cada repositorio, sin claves y en caché de sesión |
| Fuentes | Inter y JetBrains Mono (Google Fonts) | Cargadas en segundo plano (`preload` + `onload`) para no retrasar el primer pintado |

En producción solo hay dos dependencias: `react` y `react-dom`.

## Calidad y herramientas

| Herramienta | Uso |
| --- | --- |
| **Vitest** + **Testing Library** (jsdom) | Tests de datos (fechas y capturas válidas, traducción inglesa completa), utilidades e interfaz en los dos idiomas |
| **Lighthouse CI** (`@lhci/cli`) | En cada cambio: falla si accesibilidad, buenas prácticas o SEO bajan de 95, o rendimiento en móvil de 80 (`lighthouserc.json`) |
| `npm run quality` | Tests + Lighthouse en móvil y escritorio (mediana de 3) + peso gzip; guarda las cifras en `src/data/quality.json` para la página *Cómo está hecha* |
| **GitHub Actions** | *Quality* (tests, build y Lighthouse) en cada push y pull request; *Deploy* publica `master` |
| **GitHub Pages** | Hosting de la web |
