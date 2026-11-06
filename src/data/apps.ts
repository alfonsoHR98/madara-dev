// Registro único de apps de MadaraOS. Lanzador, dashboard, barra móvil y el
// comando `open` de la terminal salen de aquí: para añadir una app, agrega su
// entrada y su <WindowFrame> en src/pages/index.astro.
export interface AppEntry {
    id: string; // id del <article class="window">
    slug: string; // nombre para `open <slug>` y la búsqueda del lanzador
    label: string; // título visible
    hint: string; // qué hay dentro, para el lanzador
}

export const APPS: AppEntry[] = [
    { id: "window-home", slug: "inicio", label: "Inicio", hint: "Resumen y accesos" },
    { id: "window-about", slug: "about", label: "Sobre mí", hint: "Perfil, stack y CV" },
    { id: "window-projects", slug: "projects", label: "Proyectos", hint: "Trabajo publicado" },
    { id: "window-contact", slug: "contact", label: "Contacto", hint: "Escríbeme un mensaje" },
    { id: "window-terminal", slug: "terminal", label: "Terminal", hint: "Comandos: help, whoami…" },
    { id: "window-browser", slug: "browser", label: "Navegador", hint: "Navegador integrado" },
    { id: "window-snake", slug: "snake", label: "Snake", hint: "Un descanso" },
];

export interface ThemeEntry {
    id: string;
    label: string;
}

// Los colores de cada tema viven en src/styles/globals.css ([data-theme="…"]).
export const THEMES: ThemeEntry[] = [
    { id: "madara", label: "Madara" },
    { id: "tokyo-night", label: "Tokyo Night" },
    { id: "gruvbox", label: "Gruvbox" },
    { id: "rose-pine", label: "Rosé Pine" },
    { id: "flexoki", label: "Flexoki claro" },
];
