# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Clientes freelance: negocios o personas que buscan contratar a un desarrollador full stack para un proyecto. Llegan a madara.dev para evaluar si Alfonso Hernández (@madara) puede resolver su necesidad y decidir si lo contactan.

## Product Purpose

MadaraOS es el portafolio personal de Alfonso Hernández, Full Stack Developer en México. Presenta su perfil, proyectos, stack y vías de contacto dentro de una interfaz inmersiva con forma de sistema operativo.

La visita tiene éxito cuando el cliente:

- envía el formulario de la app Contacto;
- revisa los proyectos y entra a sus repos o demos;
- sale recordando el perfil gracias a la experiencia;
- continúa la evaluación en GitHub o LinkedIn.

## Positioning

El propio sitio funciona como demostración de oficio: un escritorio de desarrollador en mosaico, manejable con teclado, hecho a mano en Astro y CSS sin framework de UI. Tiene espacios de trabajo, lanzador, terminal, temas intercambiables y un juego. El cliente ve la capacidad técnica de primera mano en lugar de solo leer sobre ella. (Tomado del objetivo del README; no lo confirmó una entrevista.)

## Operating Context

- Se usa en escritorio y en móvil. En escritorio, las ventanas se reparten en mosaico; en móvil se ve una ventana a la vez, con una barra de apps abajo. Las apps usan container queries.
- La terminal acepta comandos como `neofetch`, `open <app>` y `theme <nombre>`. Los atajos usan Alt, porque el navegador no deja usar Super.
- El contacto sale por un formulario que envía correo con Resend desde `src/pages/api/contact.ts`.

## Capabilities and Constraints

- Apps actuales: Inicio (dashboard), About (CV), Projects, Contact, Terminal, Browser y Snake. El registro único está en `src/data/apps.ts`.
- Todo el contenido personal sale de `src/data/resume.json` en formato [JSON Resume](https://jsonresume.org/schema). `src/data/profile.ts` lo adapta para las apps. Se editan datos ahí, no en los componentes.
- El texto de la interfaz está en español.
- Los controles de ventana dependen de los `aria-label` en español (`Flotar`, `Maximizar`, `Cerrar`).
- Se despliega en Vercel con Astro (adaptador `@astrojs/vercel`).

## Brand Commitments

- Nombre: Alfonso Hernández. Alias: @madara. Dominio: madara.dev. Producto: MadaraOS.
- Metáfora central (desde 2026-11-06): un escritorio de desarrollador en mosaico inspirado en Omarchy/Hyprland, con identidad propia. Sus piezas son la barra superior, el lanzador, las ventanas con título en el borde, la terminal y los temas.
- Tipografía: JetBrains Mono, autoalojada.
- Marca: `>M` con cursor de bloque.
- No se copian el nombre, el logo ni los comandos de Omarchy.
- El wallpaper `public/wallpapers/back.png` ya no se usa en el sitio.

## Evidence on Hand

- Hay datos reales de nombre, rol, ubicación, email (contact@madara.dev), GitHub (github.com/alfonsoHR98), skills e idiomas.
- Proyectos reales registrados: tasktui (gestor de tareas de terminal en Go, con repo público, página con demo en vivo y captura real en `public/projects/`) y MadaraOS.
- **Pendiente de datos reales. No se deben inventar ni rellenar con contenido ficticio:**
  - empresas de experiencia ("Tu Empresa Actual", "Empresa Anterior");
  - los proyectos de relleno ("Proyecto 2" a "Proyecto 4") y sus URLs;
  - el perfil de LinkedIn;
  - la educación y las certificaciones;
  - la foto de avatar.
- No hay testimonios de clientes, casos de estudio, métricas ni precios. No se deben fabricar.

## Product Principles

1. El cliente debe poder llegar a contactar en pocos pasos, aunque la experiencia sea inmersiva.
2. Los proyectos reales son la prueba principal. La interfaz los enmarca y no los sustituye.
3. La experiencia de SO es la firma memorable y debe sentirse pulida, no como un truco.
4. El contenido vive en un solo archivo de datos. Ninguna superficie duplica información personal escrita a mano.
