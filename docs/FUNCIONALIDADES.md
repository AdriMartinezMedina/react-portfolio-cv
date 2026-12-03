# Funcionalidades del portfolio

Web personal que funciona a la vez como **CV online** y **portfolio de proyectos**, en español e inglés. Para la parte
técnica ver [ARQUITECTURA.md](./ARQUITECTURA.md) y [TECNOLOGIAS.md](./TECNOLOGIAS.md).

## Secciones

| Sección | Qué muestra |
| --- | --- |
| **Portada** (`Hero`) | Nombre, puesto con efecto máquina de escribir, empresas en las que he trabajado, foto y enlaces. Foco de luz que sigue al cursor |
| **Sobre mí** (`About`) | Presentación, ficha personal, cifras animadas (años de experiencia, empresas, proyectos, idiomas), "Lo que me define" con enlaces a la prueba de cada punto y el proyecto destacado |
| **Experiencia** (`ExperienceSection`) | Gráfico de la trayectoria (una barra por puesto, proporcional a su duración, con los estudios en paralelo en otra fila), línea de tiempo con vista detallada o compacta y **casos de estudio** desplegables (contexto, reto, qué hice, resultado) |
| **Recomendaciones** | Cartas de recomendación con la cita destacada; en inglés se puede alternar entre la traducción y el original |
| **Formación** | Recorrido cronológico de estudios con el trabajo al que llevó cada uno, premios y lo aprendido por mi cuenta (tecnologías de mis proyectos que no he usado en ningún empleo) |
| **Habilidades** | Stack principal con el tiempo de uso real calculado a partir de la experiencia, buscador (atajo `/`) y filtros, competencias e idiomas en la escala del MCER |
| **Proyectos** | Proyecto destacado con captura que se recorre al pasar el ratón, tarjetas del resto, filtros por tecnología generados a partir de las etiquetas, fecha del último cambio leída en directo de GitHub y vista previa a pantalla completa |
| **Contacto** | Formas de contacto con botón de copiar, formulario que prepara un email (motivo, empresa, mensaje), borrador guardado en el navegador, hora local y disponibilidad, y tarjeta vCard para la agenda |
| **Pie** | Enlaces, botón "volver arriba" con el progreso de lectura y mes de la última publicación |
| **Cómo está hecha** (`#como-esta-hecha`) | Página aparte con el stack, las cifras de calidad (tests, Lighthouse, peso de la web) y cómo se edita el contenido |

## Conexiones entre secciones

Los datos están enlazados entre sí, así que la web se puede recorrer en cualquier orden:

- Una tecnología de **Habilidades** lleva a **Experiencia** resaltando los puestos en los que se usó.
- Desde **Formación**, una tecnología abre el buscador de **Habilidades** ya filtrado.
- Los puntos de "Lo que me define" llevan a la recomendación o al caso de estudio que lo demuestra.
- Cualquier sección tiene ancla propia (`#experiencia`, `#caso-grupo-dynasoft`…) para compartirla.

## Idioma, tema y accesibilidad

- **Español e inglés**: `?lang=en` en la URL, la elección guardada o el idioma del navegador (español, catalán,
  gallego o euskera → español; cualquier otro → inglés). Al cambiar de idioma se conserva la posición de lectura.
- **Tema claro y oscuro**: sigue al sistema la primera vez y recuerda la elección.
- **Accesibilidad**: enlace "Saltar al contenido", navegación por teclado, textos alternativos y respeto a
  *reducir movimiento* (sin animaciones de entrada, contadores ni recorridos de capturas). Lighthouse exige 95 o más.

## CV para imprimir

**Descargar CV** abre el diálogo de impresión con una versión en formato documento (`PrintCV`, solo visible al
imprimir): dos páginas en el idioma elegido, listas para "Guardar como PDF". Si se configura `cvPdf` en
`profile.ts`, el botón descarga ese archivo en su lugar.

## Compartir el enlace

Metadatos Open Graph con imagen propia (`public/og-image.jpg`, 1200×630) para la vista previa en LinkedIn, WhatsApp,
Slack o X, y enlace canónico a la versión publicada.
