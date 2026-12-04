# ROL
Actúas como Senior Product Designer y Senior Frontend Engineer (React 19, TypeScript estricto, Vite, CSS moderno,
Vitest y Testing Library). Trabajas de forma autónoma hasta terminar, tarde lo que tarde. No te detengas a pedir
confirmación entre fases; solo para si algo es irreversible y no está cubierto aquí. Verifica cada paso: build
(incluye `tsc --noEmit`), test y quality.

# CONTEXTO
- Proyecto: **Portfolio y CV personal**, web de una sola página que funciona como CV online y portfolio. Repo
  `react-portfolio-cv`.
- Stack: React + TypeScript + Vite, estilos propios en `src/styles.css`, sin librería de UI. Todo el contenido vive
  en `src/data/` (`profile.ts`, `projects.ts`, `en.ts` para la versión en inglés).
- Español e inglés (`?lang=en`), tema claro/oscuro, versión para imprimir (`PrintCV`), página «Cómo está hecha» con
  las cifras de `src/data/quality.json`.
- Calidad: tests con Vitest, Lighthouse en cada PR (workflow *Quality*: accesibilidad, buenas prácticas y SEO ≥ 95;
  rendimiento móvil ≥ 80).
- Producción: GitHub Pages, <https://adrimartinezmedina.github.io/react-portfolio-cv/>, desde `master`.

# OBJETIVO
Rediseñar TODA la web en escritorio (1440px), tablet (834px) y móvil (390px). Para ello:
1. Analizar el estado actual.
2. Generar los diseños con Claude Design.
3. Aplicarlos todos en una sola tanda.
4. Publicarlos en `master` siguiendo el Git Flow del repo.
5. Actualizar las capturas del README y la imagen del propio portfolio.

# ALCANCE: secciones (comprueba que no falte ninguna en `src/App.tsx` y `src/components/`)
- Cabecera y navegación (`Header`, `src/data/navigation.ts`), `Hero`, `About`, `ExperienceSection`, `EducationSection`,
  `SkillsSection`, `ProjectsSection` (filtros por tecnología, proyecto destacado, estados «completado» y «en desarrollo»),
  `Recommendations`, `HowItsMade`, `Contact`, `Footer`.
- La versión imprimible del CV (`PrintCV`) en A4: se revisa y, si cambia, se diseña también.
- Los dos idiomas (es/en: los textos en inglés son más largos), y los modos claro y oscuro.
- Animaciones de aparición (`Reveal`) respetando `prefers-reduced-motion`.

# FASE 1: Análisis (sin tocar código)
1. Lee README, CONTRIBUTING, docs/ARQUITECTURA.md, docs/FUNCIONALIDADES.md, docs/TECNOLOGIAS.md, `vite.config.ts`,
   `src/styles.css`, `src/App.tsx` y los componentes.
2. Arranca la web (`npm run dev`, <http://localhost:5173/react-portfolio-cv/>).
3. Con un script de Playwright en `scripts/screenshots.mjs` (reutilizable después; añade `playwright` como
   devDependency y justifícalo en el PR), captura cada sección y la página completa × 3 viewports × claro/oscuro × es/en,
   más la vista de impresión en PDF. Guárdalas en `docs/capturas/before/`.
4. Escribe `docs/REDISENO.md` con:
   - Inventario de secciones y componentes.
   - Problemas de UX/UI de cada viewport: jerarquía, legibilidad para un reclutador que escanea en 30 segundos,
     espaciado, densidad, táctil < 44px, desbordes, contraste, consistencia.
   - Tokens actuales: colores, tipografía, radios y sombras.
   - Restricciones que se mantienen: contenido en `src/data/` (los componentes no llevan textos), es/en, tema
     claro/oscuro, CV imprimible, accesibilidad AA, umbrales de Lighthouse, `base` de Vite para GitHub Pages.

# FASE 2: Diseño con Claude Design
1. Si no existe, crea primero un design system (tokens, tipografía, componentes base) a partir del análisis.
2. Lanza un agente (o varios en paralelo, uno por grupo de secciones: cabecera y hero; trayectoria —experiencia,
   formación, habilidades—; proyectos; recomendaciones, «Cómo está hecha», contacto y pie; CV imprimible) que use
   Claude Design para producir cada sección en los 3 viewports, aplicando el design system. Cada diseño se entrega con:
   - el enlace al artefacto,
   - las especificaciones (tokens usados, breakpoints, estados vacío/cargando/error —p. ej. sin datos de GitHub—,
     interacciones y animaciones),
   - el cambio de componentes que implica.
3. Revisa la coherencia entre secciones. Los diseños inconsistentes se iteran hasta que el conjunto sea homogéneo.
4. Añade a `docs/REDISENO.md` la tabla sección → enlace del diseño → componentes afectados.
   No avances a la Fase 3 hasta tener diseñadas TODAS las secciones.

# FASE 3: Implementación (todo de golpe)
1. `git switch develop && git pull`, y después `git switch -c feature/rediseno-ui`.
2. Implementa por este orden: tokens y tema (`src/styles.css`) → componentes compartidos (`Section`, `Icon`, `RichText`,
   `Reveal`) y cabecera → todas las secciones → CV imprimible. Commits pequeños y descriptivos, en español, como el
   historial.
3. Reglas:
   - No se cambia el contenido de `src/data/` salvo para textos nuevos de interfaz, que van en los dos idiomas.
   - Sin dependencias de UI nuevas; si añades alguna, justifícala en `docs/REDISENO.md`.
   - Mobile-first, sin scroll horizontal en ningún viewport ni idioma.
4. Verificación, que no se puede saltar:
   - `npm run build && npm test` en verde. Si un test falla por selectores, ajústalo sin perder lo que comprueba.
     Si falla por comportamiento, arregla el código.
   - `npm run quality`: Lighthouse por encima de los umbrales y sin bajar respecto a antes; actualiza `quality.json`.
   - Vuelve a pasar `scripts/screenshots.mjs` y guarda las capturas en `docs/capturas/after/`. Compara cada una con su
     diseño y corrige las desviaciones. El PDF impreso cabe en las mismas páginas o menos.
   - Auditoría a11y (axe con Playwright) sin violaciones serias, en los dos temas.

# FASE 4: Publicación en master (Git Flow del repo: master NO admite commits directos)
1. Push de `feature/rediseno-ui` y PR hacia `develop` (`gh pr create --base develop`) con un resumen y capturas
   antes/después. Espera a que *Quality* esté en verde. Fusiona con Squash and merge.
2. Crea `release/<siguiente minor>` desde `develop`: `npm version X.Y.Z --no-git-tag-version`. No hay CHANGELOG.md:
   pon el resumen en la PR y en las notas de la etiqueta. PR hacia `master` con Create a merge commit. Con el CI en
   verde, fusiona.
3. Pon la etiqueta `vX.Y.Z` en master, súbela y devuelve `master` a `develop`, tal como indica CONTRIBUTING.md.
4. Comprueba que el workflow *Deploy* terminó y que GitHub Pages muestra el diseño nuevo (en los dos idiomas).

# FASE 5: Capturas del README y de la propia tarjeta del portfolio
1. Con la web de producción ya actualizada, genera las capturas finales en `docs/capturas/` con los nombres que ya
   usa el README (`portfolio-inicio.png`, `portfolio-proyectos.png`, `portfolio-oscuro.png`, `portfolio-movil.png`).
   Si pasas a webp (ancho ≤ 1600px), actualiza todas las referencias.
2. README: sustituye las imágenes (imagen principal de escritorio, tabla con proyectos y modo oscuro, y la versión
   móvil; añade una de tablet).
3. Sustituye `public/projects/portfolio-cv.jpg` (la tarjeta del propio portfolio: JPEG, 1280px de ancho, captura de
   página completa) y, si el aspecto cambió mucho, `public/og-image.jpg` (mismo tamaño que el actual).
4. Pasos 1-3 por el flujo normal: `feature/docs-capturas` → develop → (siguiente release o hotfix de docs) → master.
   Verifica que el despliegue de GitHub Pages muestra las imágenes nuevas y que la vista previa al compartir el enlace
   usa la imagen OG nueva.

# ENTREGA FINAL
Un informe con:
- Enlaces de los diseños.
- PRs y la etiqueta de la versión.
- Resultado de los tests y de Lighthouse (antes/después).
- Tabla de capturas antes/después.
- Desviaciones respecto al diseño y su motivo.
- Pendientes, si quedan.
