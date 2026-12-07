# Despliegue del portfolio

## GitHub Pages

La web se publica en **https://adrianmartinezmedina.dev/** (dominio propio sobre GitHub Pages) con el workflow
[`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml):

1. Se ejecuta en cada push a **`master`** (es decir, al publicar una versión; ver [CONTRIBUTING.md](../CONTRIBUTING.md))
   y también a mano desde la pestaña *Actions*.
2. Instala dependencias (`npm ci`), pasa los tests y compila (`npm run build`). **Si un test falla, no se publica.**
3. Sube `dist/` como artefacto de Pages y lo despliega en el entorno `github-pages`, que solo admite la rama
   `master`.

`develop` y las ramas `feature/*` no se publican: en ellas y en cada *pull request* corre el workflow *Quality*
(tests, build y Lighthouse).

## Configuración

- `base: '/'` en [`vite.config.ts`](../vite.config.ts): con el dominio propio la web vive en la raíz. Sin él,
  GitHub Pages la serviría en `https://adrimartinezmedina.github.io/react-portfolio-cv/` y habría que volver a
  `base: '/react-portfolio-cv/'`.
- En el repositorio, *Settings → Pages → Source*: **GitHub Actions**, y *Custom domain*:
  `adrianmartinezmedina.dev` con **Enforce HTTPS**. La antigua dirección de `github.io` redirige al dominio.
- Dominio comprado en **Vercel** (equipo `amm-devs`), que gestiona su DNS:
  - Raíz: registros `A` a `185.199.108.153`, `.109.153`, `.110.153` y `.111.153`, y `AAAA` a
    `2606:50c0:8000::153` … `8003::153` (los servidores de GitHub Pages).
  - `www`: `CNAME` a `adrimartinezmedina.github.io` (GitHub redirige `www` a la raíz).
  - El resto de subdominios sigue en Vercel (registro `*` por defecto), para publicar ahí las demos de los
    proyectos, p. ej. `legato.adrianmartinezmedina.dev`.
- No hay variables de entorno ni secretos: es una web estática.
- `__BUILD_DATE__` (mes de la build) se inyecta al compilar y aparece en el pie.

## Probar la build en local

```bash
npm run build
npm run preview   # http://localhost:4173/
```

## Capturas de los proyectos

Las capturas de `public/projects/` se toman de las demos publicadas (1280 px de ancho; las de página completa
pueden ser muy altas, porque la tarjeta destacada las recorre al pasar el ratón). Al sustituir una, conviene mantener
el nombre de archivo para no tener que tocar `src/data/projects.ts`; los tests comprueban que cada captura citada
existe.
