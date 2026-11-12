---
name: MadaraOS
description: Portafolio de Alfonso Hernández como escritorio en mosaico manejable con teclado, en una sola familia monoespaciada y temas por tokens.
colors:
  bg-deep: "#0f1513"
  bg: "#161d1b"
  surface: "#1d2523"
  surface-2: "#27302e"
  border: "#394643"
  border-strong: "#4d5c58"
  text: "#dde4e0"
  text-2: "#b2bdb8"
  muted: "#8b9892"
  accent: "#77c792"
  accent-ink: "#0f1513"
  brand: "#e0a458"
  brand-ink: "#0f1513"
  brand-hover: "#e0ad6b"
  danger: "#e3826f"
typography:
  display:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "clamp(3.2rem, 9cqi, 6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "clamp(1.6rem, 4cqi, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "clamp(1.2rem, 3.6cqi, 1.6rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "liga 0, calt 0"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  sm: "2px"
spacing:
  xs: "0.3rem"
  sm: "0.6rem"
  gap: "8px"
  md: "1.1rem"
  lg: "1.6rem"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.brand-ink}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.95rem"
  button-primary-hover:
    backgroundColor: "{colors.brand-hover}"
    textColor: "{colors.brand-ink}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.95rem"
  button-secondary-hover:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
  panel:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "1rem 0.9rem 0.85rem"
  panel-title:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    padding: "0 0.35rem"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.text-2}"
    rounded: "{rounded.sm}"
    padding: "0 0.4rem"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "0.55rem 0.65rem"
  workspace-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    height: "1.35rem"
  workspace-button-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
  launcher-item-selected:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.accent}"
    rounded: "{rounded.sm}"
    padding: "0.4rem 0.55rem"
  mobile-dock-tab-active:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.accent}"
    rounded: "{rounded.sm}"
    height: "2.5rem"
---

# Design System: MadaraOS

## Overview

**Creative North Star: "La sesión de tiling de la sierra"**

MadaraOS es un escritorio de desarrollador en mosaico (al modo de Hyprland/Omarchy) que hace de portafolio. Todo es texto monoespaciado sobre pizarra de tormenta: paneles dibujados con una línea de 1px, títulos que cortan esa línea como en una TUI, ventanas separadas por exactamente 8px y un teclado que lo controla todo (Alt+Espacio, Alt+1..3, Alt+F, Alt+Q). La densidad es la de una terminal bien configurada: mucha información por pantalla, jerarquía hecha con peso, tamaño y tres tonos de texto, nunca con cajas de color.

El sistema tiene dos voces cromáticas y nada más. El jade (accent) dice "aquí está el foco / el estado"; la brasa (brand) dice "esto es Madara / esta es la acción que importa". El resto es una escala de neutros fríos que se intercambia completa por tema (`[data-theme]` en `<html>`): Madara por defecto, Tokyo Night, Gruvbox, Rosé Pine y Flexoki claro. Ningún componente conoce los colores; solo conoce los roles.

El mundo rechaza explícitamente el "portfolio estilo macOS": nada de vidrio, semáforos, dock con magnificación ni iconos de colores. La profundidad es plana; solo lo que flota (ventana flotante, lanzador) proyecta sombra.

**Key Characteristics:**
- Una sola familia: JetBrains Mono autoalojada (variable 100–800), ligaduras desactivadas.
- Paneles y ventanas con borde de 1px, esquinas de 2px y título incrustado en el borde superior.
- Mosaico dwindle con separación de 8px, hasta 4 ventanas por espacio y 3 espacios de trabajo.
- Dos acentos con roles fijos: jade para foco/estado, brasa para marca y acción principal.
- Temas completos por tokens; cambiar de tema no toca ningún componente.
- Movimiento corto y con ease-out; todo se apaga con `prefers-reduced-motion`.

## Colors

Pizarra verdosa oscura (tono ~165°) con texto nieve del mismo tinte, un jade de foco y una brasa de marca. Neutros y jade comparten familia verde; la brasa queda a ~106° del jade para que las dos voces no se confundan; los valores del frontmatter son el tema Madara (por defecto).

### Primary
- **Brasa** (brand): la marca `>M_` (barra, arranque, dashboard, arte de neofetch), el relleno del botón principal ("Contactar", "Enviar"), las iniciales del avatar y el borde del enlace social principal. Su texto encima es **Tinta Brasa** (brand-ink). Hover: brasa mezclada al 86 % con el texto (brand-hover).

### Secondary
- **Jade** (accent): estado de foco y navegación. Borde y título de la ventana enfocada, espacio de trabajo activo (relleno), enlaces, outline de `:focus-visible` (2px, offset 2px), borde del lanzador, ítem seleccionado del lanzador, campos enfocados, títulos de sección del CV, usuario del prompt, "disponible", barras de idioma y la serpiente. Texto sobre jade: **Tinta Jade** (accent-ink).

### Tertiary
- **Coral de Alerta** (danger): solo errores (nota de error del formulario, `term-red`) y el hover del botón cerrar ventana.

### Neutral
- **Pizarra Profunda** (bg-deep): fondo del `body`, barra superior, barra móvil y pantalla de arranque. Es el "fondo de pantalla" visible en los 8px entre ventanas.
- **Pizarra** (bg): fondo de cada ventana y de los títulos incrustados (tapa la línea del borde).
- **Superficie** (surface): campos de formulario y hover de tarjetas y del prompt.
- **Superficie Alzada** (surface-2): hover de botones fantasma, ítem seleccionado del lanzador, pestaña móvil activa, rejilla de Snake y pistas de barras.
- **Línea** (border): borde de reposo de ventanas, paneles, tarjetas, tags y separadores.
- **Línea Firme** (border-strong): borde de botones secundarios, tarjeta destacada, `kbd`, scrollbar.
- **Nieve** (text): texto principal.
- **Nieve Gris** (text-2): texto secundario, descripciones, valores de `dl`.
- **Liquen** (muted): etiquetas, pistas, títulos de panel en reposo, placeholders.

### Temas
Cada tema redefine los mismos 16 tokens (`--bg-deep` … `--shadow`) en `src/styles/globals.css`, y se registra en `THEMES` de `src/data/apps.ts`. Valores completos en `.impeccable/design.json` (`extensions.themes`).

| Tema | bg | accent | brand | esquema |
|---|---|---|---|---|
| Madara | #161d1b | #77c792 | #e0a458 | oscuro |
| Tokyo Night | #1a1b26 | #7aa2f7 | #ff9e64 | oscuro |
| Gruvbox | #1d2021 | #b8bb26 | #fe8019 | oscuro |
| Rosé Pine | #191724 | #c4a7e7 | #f6c177 | oscuro |
| Flexoki claro | #fffcf0 | #1c6c66 | #a8480f | claro |

### Named Rules
**The Dos Voces Rule.** El jade marca foco y estado; la brasa marca la identidad y como máximo una acción principal por vista. Nunca se intercambian sus papeles y no se añade un tercer acento.

**The Solo Roles Rule.** Ningún componente escribe un color literal: todo sale de `var(--token)`. Un tema nuevo es un bloque `[data-theme]` con los 16 tokens y una entrada en `THEMES`; si un componente se ve mal en un tema, se arregla el token, no el componente.

## Typography

**Display Font:** JetBrains Mono (con ui-monospace, SF Mono, Menlo, Consolas, monospace)
**Body Font:** JetBrains Mono
**Label/Mono Font:** JetBrains Mono

**Character:** Una única voz de terminal; la jerarquía la hacen el peso (400 a 800), el tamaño y el tracking negativo en los tamaños grandes. `font-variant-ligatures: none` para que el código se lea literal.

### Hierarchy
- **Display** (800, clamp(3.2rem, 9cqi, 6rem), 1): solo la marca `>M_` del panel central del inicio (y su versión de arranque, clamp(3rem, 10vw, 5rem)).
- **Headline** (700, clamp(1.6rem, 4cqi, 2.6rem), 1.1): el nombre en el dashboard.
- **Title** (600, clamp(1.2rem, 3.6cqi, 1.6rem), 1.25): título de una app (Contacto, proyecto destacado). Escalones menores: 1.15rem en "Mi trabajo", 0.92–1rem en nombres de proyecto/rol.
- **Body** (400, 0.875rem, 1.6): todo el texto corrido; descripciones limitadas a 58–62ch. La terminal baja a 0.82rem.
- **Label** (500, 0.75rem, 1.2): títulos de panel y de ventana, barra superior, pistas, tags, footers del lanzador (0.72rem). Siempre en minúsculas tal como se escriben, sin mayúsculas forzadas ni tracking positivo.

### Named Rules
**The Una Familia Rule.** No entra una segunda tipografía. Si algo necesita destacar, sube de peso o de tamaño dentro de JetBrains Mono.

**The Escala por Contenedor Rule.** Los tamaños grandes se escalan con `cqi` (el ancho de la ventana), no con `vw`: una app se ve igual en mosaico, maximizada o flotante.

## Layout

El escritorio (`.desktop`) ocupa la pantalla bajo la barra fija de 2rem. El gestor (script de `src/pages/index.astro`) reparte las ventanas en mosaico **dwindle**: cada nueva ventana divide a la mitad el último hueco, en vertical si el hueco es más ancho que 1.1× su alto y en horizontal si no. Separación fija de 8px entre ventanas y contra los bordes. Máximo 4 ventanas en mosaico por espacio (la más antigua no enfocada se cierra al abrir la quinta), 3 espacios de trabajo, una ventana maximizada opcional y ventanas flotantes (62 % × 72 % del área, máx. 760 × 620px, centradas, arrastrables por el título y redimensionables desde la esquina).

Dentro de cada ventana el contenido es un contenedor (`container-type: inline-size`) con padding 0.85rem 1.1rem 1.1rem, y cada app se reorganiza con container queries, no con media queries. El dashboard de inicio pasa de 1 columna (hero, apps, proyecto, stack, estado, prompt) a 2 columnas desde 620px y a 3 columnas desde 1000px (apps 13–16rem | hero | proyecto/stack/estado 17–24rem, con el prompt a todo el ancho abajo).

Ritmo: 0.3rem entre tags, 0.6rem entre botones, 1.1rem de padding de contenido y separación de columnas, 1.35–1.6rem entre bloques.

**Móvil (≤720px):** una sola ventana a la vez a pantalla completa, barra de apps abajo (3.25rem) con el botón `>M` del lanzador y una pestaña por ventana abierta; se ocultan los controles flotar/maximizar, el nombre de la app enfocada en la barra y el borde de foco en jade. Los campos suben a 16px para evitar el zoom de iOS.

## Elevation & Depth

Plano por defecto. La profundidad se expresa con tres tonos de fondo (bg-deep detrás de todo, bg en las ventanas, surface/surface-2 en estados) y con el borde: reposo en Línea, foco en Jade. Solo lo que flota sobre el mosaico proyecta sombra, y la sombra usa el token `--shadow` del tema.

### Shadow Vocabulary
- **Ventana flotante** (`box-shadow: 0 18px 40px -12px var(--shadow)`): solo en `.window.is-floating`.
- **Lanzador** (`box-shadow: 0 24px 60px -16px var(--shadow)`): el diálogo de Alt+Espacio, sobre un backdrop negro al 45 %.

### Named Rules
**The Flotar o Nada Rule.** Una superficie en mosaico nunca lleva sombra. La sombra aparece solo cuando algo se separa del mosaico (flotante, lanzador).

## Shapes

Esquinas casi rectas en todo (2px, `--radius`): ventanas, paneles, botones, tags, campos, `kbd`, ítems de lista. No hay píldoras ni círculos; hasta el indicador de "disponible" y los cursores son cuadrados. Los bordes son siempre de 1px y sólidos. El gesto de forma propio es el **borde cortado**: el marco de la ventana empieza a media altura de la barra de título (pseudo-elemento `::before` con `inset: calc(var(--title-h) / 2) 0 0`), y el título y los controles llevan un fondo solo en su mitad inferior, así que "cortan" la línea; los paneles hacen lo mismo con un `.panel-title` absoluto a `translateY(-50%)`.

### Named Rules
**The Borde Cortado Rule.** Las ventanas y los paneles se nombran en su propio borde superior, en minúsculas y en Label/Liquen. No se añaden cabeceras de caja rellenas ni barras de título con fondo.

## Components

### Buttons
Rectos y tranquilos; el peso lo pone el color, no el tamaño.
- **Shape:** esquinas de 2px, borde de 1px.
- **Primary:** relleno brasa con tinta brasa, peso 600, padding 0.5rem 0.95rem. Uno por vista ("Contactar" en inicio, "Enviar" en contacto).
- **Secondary:** sin relleno, borde Línea Firme, texto Nieve, peso 500.
- **Hover / Focus:** el secundario toma Superficie Alzada; el primario se aclara hacia el texto (86 %). Transición de fondo y borde de 150ms. Foco: outline jade de 2px con offset de 2px (global).
- **Disabled:** opacidad 0.55 y cursor `progress`.
- **Botón de icono (controles de ventana, navegador):** 1.3 × 1.2rem, icono Lucide de 13px en Liquen; hover con Superficie Alzada y Nieve; cerrar se vuelve coral; maximizar activo (`aria-pressed`) en jade.

### Chips
- **Style:** tag con borde Línea de 1px, texto Nieve Gris a 0.75rem, padding 0 0.4rem, esquinas de 2px, sin relleno.
- **State:** no tienen estados; son etiquetas de stack, no filtros.

### Cards / Containers
- **Panel:** borde Línea, esquinas 2px, padding 1rem 0.9rem 0.85rem, título incrustado. Es el contenedor del dashboard.
- **Tarjeta de proyecto / contacto:** borde Línea, padding ~0.8–1.1rem; hover a Línea Firme + Superficie, o a borde jade en tarjetas enlazadas del CV. La tarjeta destacada usa Línea Firme en reposo.
- **Captura de proyecto:** imagen real del proyecto dentro de un marco de Línea Firme con el nombre incrustado en el borde, como un panel más. A partir de 860px de ventana va a la derecha del texto (1 : 1.7); por debajo, bajo el texto. No se recolorea por tema: es una captura, no una ilustración.
- **Enlaces de proyecto:** "Ver demo" (icono play; abre la demo dentro de la app Navegador, o en pestaña nueva en móvil o con Ctrl/Cmd) y "Ver código" (flecha diagonal, pestaña nueva). Componente `src/components/ProjectLinks.astro`.
- **Background:** transparente sobre la Pizarra de la ventana.
- **Shadow Strategy:** ninguna (ver Elevation & Depth).

### Inputs / Fields
- **Style:** fondo Superficie, borde Línea de 1px, esquinas 2px, padding 0.55rem 0.65rem, 0.875rem (1rem en móvil). Etiqueta encima a 0.78rem en Nieve Gris. Select con flecha dibujada con dos gradientes en Liquen.
- **Focus:** sin outline; el borde pasa a jade.
- **Error / Success:** la nota bajo el formulario cambia a coral o jade según `data-state`.

### Navigation
- **Barra superior:** 2rem, fondo Pizarra Profunda, texto Label. Izquierda: botón `>M_` (abre el lanzador; el cursor parpadea), espacios 1–3 (activo relleno de jade, con ventanas en Nieve, vacíos en Liquen), nombre de la app enfocada. Derecha: tema actual con icono de paleta (Alt+T cicla) y reloj con cifras tabulares.
- **Lanzador (Alt+Espacio):** `<dialog>` de 34rem a 16vh del borde, borde jade, sombra de lanzador. Búsqueda arriba, grupos "apps" y "temas", ítem seleccionado con Superficie Alzada y etiqueta en jade, footer con `kbd`.
- **Móvil:** barra inferior con `>M` y pestañas de 2.5rem; la activa en jade sobre Superficie Alzada.

### Ventana en mosaico (signature)
`WindowFrame` es el componente central: título en minúsculas en el borde, controles flotar/maximizar/cerrar a la derecha, contenido con scroll propio. Reposo: borde y título en Línea/Liquen. Enfocada: borde y título en jade (transición de borde 150ms). Al abrirse entra con opacidad 0→1 y escala 0.985→1 en 200ms; al recolocarse el mosaico, posición y tamaño se deslizan 260ms con `--ease-out`. Flotante: fondo sólido bajo título y controles, sombra de flotante, cursor `grab`.

### Marca `>M_`
`>M` en peso 700–800 y color brasa seguido de un bloque-cursor del ancho de un carácter. Solo el cursor de la barra (y el de la pantalla de arranque) parpadea en reposo (1.1s, `steps(1)`); el grande del dashboard es estático, y el del prompt y la terminal solo parpadean con hover o foco.

## Do's and Don'ts

### Do:
- **Do** separar ventanas con 8px exactos de Pizarra Profunda y dejar que el mosaico decida el tamaño.
- **Do** nombrar cada ventana y panel en su borde superior, en minúsculas, a 0.75rem y en Liquen (jade cuando la ventana está enfocada).
- **Do** usar jade para foco, selección y estado, y brasa solo para la marca y una acción principal por vista.
- **Do** referenciar siempre `var(--token)` y probar cada pantalla nueva en los cinco temas, incluido Flexoki claro.
- **Do** escalar tipografía grande con `cqi` y reorganizar apps con container queries.
- **Do** mover ventanas con `cubic-bezier(0.16, 1, 0.3, 1)` en 200–260ms y respetar `prefers-reduced-motion` (todo a cero).
- **Do** dar a cada acción frecuente un atajo Alt+tecla y mostrarlo en el `title` o en un `kbd`.

### Don't:
- **Don't** usar vidrio, desenfoque, semáforos de colores, dock con magnificación ni iconos de app a color: es el "portfolio estilo macOS" que este mundo rechaza.
- **Don't** introducir una segunda familia tipográfica ni activar ligaduras.
- **Don't** redondear más de 2px ni usar píldoras o círculos.
- **Don't** poner sombra a una ventana en mosaico o a un panel.
- **Don't** dejar más de un cursor parpadeando en reposo en la misma pantalla.
- **Don't** escribir colores literales en componentes ni crear un tercer acento.
