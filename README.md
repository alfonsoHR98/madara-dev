# MadaraOS Portfolio

Portafolio personal con forma de escritorio en mosaico (inspirado en Omarchy/Hyprland, con identidad propia), construido con Astro.

Incluye:
- Ventanas en mosaico con espacios de trabajo, modo flotante y maximizar
- Dashboard de inicio con perfil, stack, proyecto destacado y contacto
- Lanzador con búsqueda (Alt + Espacio) y atajos con Alt
- Cinco temas intercambiables (Madara, Tokyo Night, Gruvbox, Rosé Pine, Flexoki claro)
- Terminal con `help`, `whoami`, `open <app>`, `theme <nombre>`
- Vista móvil de una ventana a la vez con barra de apps abajo

## Stack

- Astro
- TypeScript
- CSS propio (sin framework UI), JetBrains Mono autoalojada
- Lucide Icons
- Resend para el formulario de contacto

## Ejecutar en local

```bash
npm install
npm run dev
```

La app corre en `http://localhost:4321`.

## Scripts

```bash
npm run dev      # desarrollo
npm run build    # build producción
npm run preview  # preview local del build
```

## Estructura principal

```text
src/
  components/
    apps/          # apps renderizadas dentro de ventanas (Home, About, Projects…)
    shell/         # barra superior, barra móvil y lanzador
    windows/       # marco base de ventana
  data/
    resume.json    # contenido (formato JSON Resume)
    profile.ts     # adaptador para las apps
    apps.ts        # registro único de apps y temas
  layouts/
    OSLayout.astro
  pages/
    index.astro    # composición del shell + gestor de ventanas en mosaico
  styles/
    globals.css    # temas (tokens) y estilos
public/
  fonts/           # JetBrains Mono (OFL)
```

## Personalización rápida

- Contenido: `src/data/resume.json` (quita `draft` de una entrada cuando el dato sea real)
- Apps y temas: `src/data/apps.ts`
- Colores de cada tema: bloques `[data-theme]` en `src/styles/globals.css`
- Comandos de terminal: `src/components/apps/TerminalApp.astro`

## Objetivo del proyecto

Mostrar perfil profesional y proyectos en una interfaz inmersiva, con foco en experiencia visual, interacción fluida y branding técnico personal.
