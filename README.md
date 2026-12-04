# Los Pollos Hermanos — Presentación de venta

Presentación del Proyecto Final DevOps 2026, con scroll animado. No forma
parte de lo que se entrega del proyecto: el código vive en
`AAGCAaron/Restaurante` y `AAGCAaron/pollos-gitops`.

## Abrirla

Abre `index.html` en Chrome, Edge o Brave. No necesita internet, servidor ni
build.

| Tecla | Acción |
|---|---|
| ↓ → Espacio Av Pág | Siguiente sección |
| ↑ ← Re Pág | Sección anterior |
| Inicio / Fin | Primera / última |
| N | Notas del orador |
| F | Pantalla completa |

Para abrir una sección directo: `index.html#07`.

## Archivos

| Archivo | Qué es |
|---|---|
| [CONTEXTO.md](CONTEXTO.md) | Brief completo: mensaje, guion por sección, datos reales, estilo y animación |
| `index.html` | Las 15 secciones (cada una trae sus notas en `<aside class="notas">`) |
| `styles.css` | Paleta y tipografía de la tienda, layout de cada sección |
| `main.js` | La alita que viaja con el scroll, las entradas y las simulaciones |
| `assets/menu/` | Las 24 fotos del menú |
| `vendor/` | GSAP 3.12.5 + ScrollTrigger y las fuentes, en local |

## Mover la alita

Cada `<section>` lleva `data-wing="x,y,escala,rotación,gris"`: `x` en `vw` y
`y` en `vh` desde el centro de la pantalla, y `gris` en 1 para dejarla sin
color.
