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

El propio sitio funciona como demostración de oficio: un escritorio con ventanas, dock, terminal y un juego hechos a mano en Astro y CSS sin framework de UI. El cliente ve la capacidad técnica de primera mano en lugar de solo leer sobre ella. (Tomado del objetivo del README; no lo confirmó una entrevista.)

## Operating Context

- Se usa en escritorio y en móvil. El shell adapta su layout y las ventanas usan container queries.
- La terminal acepta comandos como `neofetch` y `open <app>`. Hay atajos de teclado tipo SO.
- El contacto sale por un formulario que envía correo con Resend desde `src/pages/api/contact.ts`.

## Capabilities and Constraints

- Apps actuales: About (CV), Projects, Contact, Terminal, Browser y Snake.
- Todo el contenido personal sale de `src/data/resume.json` en formato [JSON Resume](https://jsonresume.org/schema). `src/data/profile.ts` lo adapta para las apps. Se editan datos ahí, no en los componentes.
- El texto de la interfaz está en español.
- Los controles de ventana dependen de los `aria-label` en español (`Cerrar`, `Minimizar`, `Maximizar`).
- Se despliega en Vercel con Astro (adaptador `@astrojs/vercel`).

## Brand Commitments

- Nombre: Alfonso Hernández. Alias: @madara. Dominio: madara.dev. Producto: MadaraOS.
- Metáfora central: un sistema operativo de escritorio, con menubar, dock, ventanas, terminal y wallpaper propio en `public/wallpapers/back.png`.

## Evidence on Hand

- Hay datos reales de nombre, rol, ubicación, email (contact@madara.dev), GitHub (github.com/alfonsoHR98), skills e idiomas.
- MadaraOS es el único proyecto real registrado.
- **Pendiente de datos reales. No se deben inventar ni rellenar con contenido ficticio:**
  - empresas de experiencia ("Tu Empresa Actual", "Empresa Anterior");
  - los proyectos 2 a 4 y sus URLs;
  - el perfil de LinkedIn;
  - la educación y las certificaciones;
  - la foto de avatar.
- No hay testimonios de clientes, casos de estudio, métricas ni precios. No se deben fabricar.

## Product Principles

1. El cliente debe poder llegar a contactar en pocos pasos, aunque la experiencia sea inmersiva.
2. Los proyectos reales son la prueba principal. La interfaz los enmarca y no los sustituye.
3. La experiencia de SO es la firma memorable y debe sentirse pulida, no como un truco.
4. El contenido vive en un solo archivo de datos. Ninguna superficie duplica información personal escrita a mano.
