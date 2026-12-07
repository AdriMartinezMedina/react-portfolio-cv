# Arquitectura del portfolio

Una **aplicación de una sola página** en React, sin servidor: Vite la compila a archivos estáticos que sirve GitHub
Pages. Todo el contenido vive en `src/data/` y los componentes solo lo presentan.

```
src/data/profile.ts ─┐
src/data/projects.ts ┼─► src/data/index.ts ─► componentes (src/components/) ─► HTML estático en /dist
src/data/en.ts ──────┘   (idioma actual)            │
                                                     └─► API pública de GitHub (fecha del último cambio)
```

## Estructura de carpetas

```
index.html              Metadatos, Open Graph, fuentes y punto de montaje
src/
  main.tsx              Arranque de React y saltos exactos a anclas (#seccion)
  App.tsx               Orden de las secciones, idioma, vista "Cómo está hecha" y posición de lectura
  components/           Una sección por archivo (Hero, About, ExperienceSection, ProjectsSection, Contact…)
                        más piezas comunes: Section, Reveal (animación de entrada), Icon, RichText
  data/
    profile.ts          Datos personales, experiencia, formación, habilidades e idiomas (en español)
    projects.ts         Proyectos del portfolio
    en.ts               Traducción al inglés, por clave (empresa, fecha de inicio, id de proyecto…)
    index.ts            Mezcla el contenido con su traducción y lo exporta en el idioma actual
    navigation.ts       Enlaces del menú
    quality.json        Cifras de calidad generadas por npm run quality
  i18n.ts               Detección y cambio de idioma; t('es', 'en')
  hooks.ts              useInView, useCountUp, useTypewriter, useNow
  github.ts             useLastPush: último cambio de un repositorio (API de GitHub, caché de sesión)
  utils.ts              Fechas, duraciones, rutas a /public (asset) y anclas
  vcard.ts              Tarjeta de contacto .vcf
  styles.css            Estilos, temas, animaciones e impresión
public/                 Foto, imagen Open Graph, iconos y capturas de proyectos (public/projects/)
scripts/quality.mjs     Medición de calidad (tests, Lighthouse y peso)
docs/                   Esta documentación
```

## Decisiones de diseño

- **Contenido separado de la presentación.** Para cambiar el CV o añadir un proyecto solo se editan los archivos
  de `src/data/`; los filtros, cifras y enlaces entre secciones se calculan a partir de esos datos (por ejemplo,
  los años de uso de cada tecnología salen de las fechas de la experiencia, sin contar dos veces los solapes).
- **Traducción por clave.** `en.ts` solo contiene los textos traducidos, indexados por un campo estable
  (empresa, fecha, id). `index.ts` los mezcla con el original, y un test comprueba que no falte ninguno.
- **Cambio de idioma sin estado global.** `applyLang()` reconstruye las exportaciones de `data/index.ts` y la
  aplicación se vuelve a montar con una `key` nueva; antes se guarda la sección que se estaba leyendo para volver a
  ella.
- **Sin router.** La página *Cómo está hecha* se abre con el ancla `#como-esta-hecha`; el resto de anclas llevan a
  secciones. Antes de saltar a una sección se desactiva `content-visibility` (`renderAllSections`) para que la
  posición de destino se calcule con las alturas reales.
- **Rutas de `public/` independientes de dónde se publique.** En los datos se escriben como `/projects/x.jpg` y
  `asset()` les añade la base de Vite (`/` con el dominio propio; sería `/react-portfolio-cv/` sin él).
- **Datos en directo solo cuando hacen falta.** La fecha del último cambio de cada proyecto se pide a GitHub cuando
  la tarjeta se acerca a la pantalla, se guarda en `sessionStorage` y, si falla, simplemente no se muestra.
- **Formulario de contacto sin servidor.** Prepara un email con `mailto:` (asunto según el motivo) y guarda el
  borrador en `localStorage`.
