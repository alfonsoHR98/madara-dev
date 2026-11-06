# AGENTS.md

## Project Shape
- Single Astro portfolio app (no React islands; every window is an `.astro` component). There is no monorepo/workspace config.
- UI copy and content are Spanish. Keep Spanish wording unless the user asks for a language change.
- The shell is a tiling desktop (Omarchy/Hyprland-inspired, own identity): `src/pages/index.astro` composes the bar, the windows and the launcher, and owns the inline window-manager script (workspaces, dwindle tiling, floating, maximize, Alt shortcuts, themes, mobile one-window view).
- `src/layouts/OSLayout.astro` imports the only global stylesheet, `src/styles/globals.css`. Themes are CSS custom properties under `:root[data-theme="…"]`; the font is self-hosted JetBrains Mono in `public/fonts/` (OFL).
- Design context for Impeccable lives in `PRODUCT.md` and `.impeccable/`.

## Commands
- Dev server: `npm run dev` (`astro dev`, default `http://localhost:4321`).
- Production build / main verification: `npm run build`.
- Preview a built site: `npm run preview`.
- Astro CLI passthrough: `npm run astro -- <command>`.
- No lint, test, typecheck, formatter, CI, or pre-commit config is currently defined; do not claim those checks passed unless you add/run them.

## Package Manager
- `pnpm-lock.yaml` is present, but `package.json` has no `packageManager` and README documents `npm install`. Avoid accidentally adding a second lockfile during dependency work.
- Dependencies in the lockfile include `@astrojs/react` with Node `>=22.12.0`; old Node versions may fail install/build even though the root package has no `engines` field.

## App Wiring Gotchas
- `src/data/apps.ts` is the single app/theme registry. To add an app: add its entry there and its `<WindowFrame>` in `src/pages/index.astro`; the launcher, home menu, mobile dock and the terminal `open <app>` command read the registry. New themes need an entry there and a `[data-theme]` token block in `globals.css`.
- `src/data/resume.json` (JSON Resume schema) is the content source; `src/data/profile.ts` adapts it for the apps. Entries with `custom.madaraOS.draft: true` are placeholders and are hidden everywhere.
- Window control buttons are found by their Spanish `aria-label` values (`Flotar`, `Maximizar`, `Cerrar`); renaming them breaks the controls.
- Apps talk to the window manager through DOM events: `madara:open-app`, `madara:close-app`, `madara:set-theme`, `madara:launcher` (in) and `madara:opened`, `madara:theme-changed` (out).
- `BrowserApp.astro` embeds sites in an iframe; many sites (GitHub, MDN) refuse embedding and render blank.
