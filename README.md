# Portfolio y CV personal

[![Deploy](https://github.com/AdriMartinezMedina/react-portfolio-cv/actions/workflows/deploy.yml/badge.svg)](https://github.com/AdriMartinezMedina/react-portfolio-cv/actions/workflows/deploy.yml)
[![Quality](https://github.com/AdriMartinezMedina/react-portfolio-cv/actions/workflows/quality.yml/badge.svg)](https://github.com/AdriMartinezMedina/react-portfolio-cv/actions/workflows/quality.yml)

🌐 **[adrimartinezmedina.github.io/react-portfolio-cv](https://adrimartinezmedina.github.io/react-portfolio-cv/)** · [English version](https://adrimartinezmedina.github.io/react-portfolio-cv/?lang=en) · [Cómo está hecha](https://adrimartinezmedina.github.io/react-portfolio-cv/#como-esta-hecha)

Web personal hecha con **React + TypeScript + Vite** que funciona como CV online y portfolio de proyectos.

![Portfolio: inicio](docs/capturas/portfolio-inicio.png)

| Proyectos | Modo oscuro |
| --- | --- |
| ![Sección de proyectos con el proyecto destacado](docs/capturas/portfolio-proyectos.png) | ![Sección de habilidades en modo oscuro](docs/capturas/portfolio-oscuro.png) |

<details>
<summary>Versión móvil</summary>

<img src="docs/capturas/portfolio-movil.png" alt="Portfolio en el móvil" width="320">

</details>

## Documentación

| Documento | Contenido |
| --- | --- |
| [docs/FUNCIONALIDADES.md](./docs/FUNCIONALIDADES.md) | Secciones, idiomas, tema, accesibilidad y CV para imprimir |
| [docs/TECNOLOGIAS.md](./docs/TECNOLOGIAS.md) | Lenguajes, stack y herramientas de calidad |
| [docs/ARQUITECTURA.md](./docs/ARQUITECTURA.md) | Carpetas, flujo de los datos y decisiones de diseño |
| [docs/DESPLIEGUE.md](./docs/DESPLIEGUE.md) | GitHub Pages y configuración |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Ramas (`master`, `develop`, `feature/*`) y cómo publicar una versión |

## Comandos

```bash
npm install      # instalar dependencias (solo la primera vez)
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # genera la versión de producción en /dist
npm run preview  # previsualiza la build de producción
npm test         # tests (datos, traducciones e interfaz)
npm run quality  # tests + Lighthouse; guarda las cifras en src/data/quality.json
```

## Calidad

- **Tests** con Vitest y Testing Library: fechas y capturas válidas, versión en inglés completa y la interfaz
  funcionando en los dos idiomas. Si un test falla, GitHub Actions no publica la web.
- **Lighthouse** en cada cambio (workflow *Quality*): falla si accesibilidad, buenas prácticas o SEO bajan de 95,
  o el rendimiento en móvil baja de 80.
- `npm run quality` mide de nuevo (mediana de 3 ejecuciones) y actualiza las cifras que se ven en la página
  *Cómo está hecha*.

## Cómo editar el contenido

No hace falta tocar componentes: **todo el contenido está en `src/data/`**.

| Archivo | Qué contiene |
| --- | --- |
| `src/data/profile.ts` | Datos personales, sobre mí, experiencia, formación, certificaciones, habilidades e idiomas |
| `src/data/projects.ts` | Lista de proyectos del portfolio |

### Añadir un proyecto nuevo

1. (Opcional) Guarda una captura en `public/projects/`, p. ej. `public/projects/mi-web.png` (recomendado 16:9, ~1280×720).
2. Añade un bloque en `src/data/projects.ts`:

```ts
{
  id: 'mi-web',
  title: 'Mi nueva web',
  description: 'Qué es, qué problema resuelve y qué hiciste tú.',
  image: '/projects/mi-web.png',
  tags: ['React', 'TypeScript'],
  demoUrl: 'https://mi-web.com',
  repoUrl: 'https://github.com/tu-usuario/mi-web',
  date: '2026-12',
  featured: true,          // opcional: aparece primero
  status: 'completado',    // o 'en desarrollo'
},
```

Los filtros por tecnología se generan automáticamente a partir de los `tags`.

### Foto y CV en PDF

- Foto: pon `public/avatar.jpg` y en `profile.ts` usa `avatar: '/avatar.jpg'`.
- CV PDF: pon `public/cv.pdf` y usa `cvPdf: '/cv.pdf'`. Si lo dejas vacío, el botón **Descargar CV** abre el diálogo de impresión con una versión optimizada para papel (puedes "Guardar como PDF").

## Despliegue (GitHub Pages)

La web se publica automáticamente en **https://adrimartinezmedina.github.io/react-portfolio-cv/** cada vez que se publica una versión en `master` (workflow en `.github/workflows/deploy.yml`; ver [CONTRIBUTING.md](./CONTRIBUTING.md)). Puedes seguir el progreso en la pestaña **Actions** del repositorio.

- Las rutas a archivos de `public/` en los datos (`/avatar.jpg`, `/cv.pdf`, `/projects/...`) se escriben empezando por `/`; la web les añade el prefijo `/react-portfolio-cv/` automáticamente.
- Si cambias el nombre del repositorio, actualiza `base` en `vite.config.ts`.
- Si más adelante usas un dominio propio o Vercel/Netlify, pon `base: '/'`.
