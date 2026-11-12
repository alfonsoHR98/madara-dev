---
target: MadaraOS sitio completo
total_score: 23
max_score: 36
na_heuristics: 10
p0_count: 1
p1_count: 2
target_identity: "file:/Users/madaradev/work/madaradev/madara-dev/src/pages/index.astro"
target_fingerprint: "sha256:bd7b202c25df99a23462e9d9ef15344f7d72eca6801c4df8d55dcdc24340d991"
target_path: /Users/madaradev/work/madaradev/madara-dev/src/pages/index.astro
timestamp: 2026-11-06T17-11-48Z
slug: src-pages-index-astro
closed: true
---
# Critique: MadaraOS (src/pages/index.astro), 2026-11-06

Método: dual-agent (A: revisión de diseño · B: detector). Ningún agente pudo usar el navegador (la extensión de Chrome no estaba conectada); B hizo un escaneo headless de la URL como respaldo.

## Salud del diseño: 23/36 (64 %, Aceptable). La #10 no aplica.
| # | Heurística | Pts | Hallazgo |
|---|---|---|---|
| 1 | Estado del sistema | 3 | Al pulsar una app que ya está activa, se minimiza (index.astro:223) |
| 2 | Mundo real | 3 | Jerga para clientes no técnicos: "builds activos", "Resend conectado", "Snap lateral" |
| 3 | Control y libertad | 2 | La búsqueda y "Apagar" del Inicio no hacen nada (StartMenu.astro:8,55) |
| 4 | Consistencia | 2 | Snake no está en Inicio; los atajos dicen 1..5 pero hay 6 apps; choques con Cmd+W y Cmd+1 |
| 5 | Prevención de errores | 3 | El select viene con "Web app" preseleccionado |
| 6 | Reconocer, no recordar | 2 | La terminal se abre sola y exige saber comandos |
| 7 | Flexibilidad | 3 | Atajos, snap y open <app> |
| 8 | Estética y minimalismo | 2 | Mucho cromo para poco contenido real; Contacto y Snake pesan lo mismo |
| 9 | Recuperarse de errores | 3 | "Faltan variables de entorno" llegaría al cliente (api/contact.ts:36) |
| 10 | Ayuda | n/a | Portafolio |

## Especificidad
Es intercambiable en un 70 % con cualquier "portfolio estilo macOS": semáforos, dock con magnificación, vidrio oscuro y paleta de Apple. Lo propio (arranque >M_, neofetch, Space Grotesk + JetBrains Mono, wallpaper) queda en la periferia. Detector: overused-font Space Grotesk (OSLayout.astro:77); bounce-easing en ventana y dock (globals.css:430, 2651); blinking-cursor en la terminal (intencional). Falso positivo: Inter en el email (api/contact.ts:73). Móvil: 0 hallazgos.

## Problemas prioritarios
1. [P0] Los placeholders se presentan como contenido real: "4 builds activos", Proyecto 2-4, "Tu Empresa Actual" y LinkedIn tu-perfil. → harden, distill
2. [P1] No hay un camino de 5 s a Contacto; la Terminal se abre sola (index.astro:102) y en móvil tapa todo; Contacto no está anclado en el dock. → onboard, clarify
3. [P1] Controles muertos o incoherentes: búsqueda y Apagar sin handler, activate que minimiza, registros de apps desincronizados. → polish
4. [P2] "Descargar CV" llama a window.print() sin @media print. → harden
5. [P2] El éxito del envío es una línea plana y el error 500 sale con texto técnico; "Resend conectado" es ruido. → clarify, delight

## Personas
- Cliente freelance: 1 proyecto sin enlace, 3 de relleno y LinkedIn roto; pierde confianza antes del formulario.
- Jordan: terminal vacía; la ventana se le minimiza.
- Casey: la terminal ocupa la pantalla; posible teclado por autofocus; semáforos diminutos.
- Riley: las ventanas pueden quedar fuera de pantalla; solo eventos mouse; 100vh; iframes bloqueados en Browser.

## Menores
Vidrio muy translúcido (contraste sin verificar); dock sin etiquetas en móvil; viñetas literales leídas por el lector de pantalla; reloj que se actualiza cada segundo; sudo en inglés; barras de porcentaje en idiomas; "010" con 10+ proyectos.

## Preguntas
1. Si un cliente se va a los 8 s, ¿qué se lleva?
2. ¿Qué del escritorio es tuyo y no de Apple?
3. ¿Mejor un caso real a fondo que cuatro tarjetas?
