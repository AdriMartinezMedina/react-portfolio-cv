# Portfolio y CV personal

Web personal hecha con **React + TypeScript + Vite** que funciona como CV online y portfolio de proyectos.

## Comandos

```bash
npm install      # instalar dependencias (solo la primera vez)
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # genera la versión de producción en /dist
npm run preview  # previsualiza la build de producción
```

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

La web se publica automáticamente en **https://adrimartinezmedina.github.io/react-portfolio-cv/** cada vez que haces `git push` a `main` (workflow en `.github/workflows/deploy.yml`). Puedes seguir el progreso en la pestaña **Actions** del repositorio.

- Las rutas a archivos de `public/` en los datos (`/avatar.jpg`, `/cv.pdf`, `/projects/...`) se escriben empezando por `/`; la web les añade el prefijo `/react-portfolio-cv/` automáticamente.
- Si cambias el nombre del repositorio, actualiza `base` en `vite.config.ts`.
- Si más adelante usas un dominio propio o Vercel/Netlify, pon `base: '/'`.
