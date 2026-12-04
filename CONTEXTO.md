# Contexto de la presentación: Los Pollos Hermanos

Brief completo para construir y mantener la presentación de venta del Proyecto
Final DevOps 2026. Este repo es **aparte** del proyecto entregable
(`AAGCAaron/Restaurante` + `AAGCAaron/pollos-gitops`): aquí solo vive el
material del pitch y **no** se entrega al profesor como parte del código.

---

## 1. Qué es y para quién

| | |
|---|---|
| Formato | Página HTML con **scroll animado por pantallas** (cada sección ocupa la pantalla completa y se acomoda sola al hacer scroll) |
| Público | El profesor (el "cliente") y el grupo, en la presentación final |
| Qué se vende | **La plataforma**: una tienda en línea para un restaurante que **no deja de vender**, se despliega sola desde Git y avisa cuando algo falla |
| Rubro de la rúbrica | *Presentación y venta* (15 pts): pitch, justificación de Node.js y del clúster, comparación con el stack del Proyecto 3, todos hablan |
| Duración objetivo | ~15–20 min incluyendo las demos en vivo |
| Idioma | Español |

### Mensaje central (una frase)

> **"Una tienda que nunca deja de vender: si algo se rompe, nos enteramos en
> minutos y Git la regresa a como debe estar."**

Tres promesas que se repiten en todo el pitch:

1. **Sigue vendiendo** aunque se caiga una parte (degradación elegante).
2. **Se despliega sola**: un commit llega a producción sin tocar el clúster
   (*Tekton construye, Argo CD despliega*).
3. **Se ve todo**: métricas, logs y trazas enlazados, y alertas en Telegram.

---

## 2. Dirección visual

Tomada de las 3 referencias que se compartieron (plantillas de menú de
restaurante), adaptada a la marca que ya usa el frontend de la tienda.

### Lo que se toma de las referencias

- **Tarjetas blancas/crema** con mucho aire y títulos grandes en dos pesos
  ("Delicious **Special Menu**").
- **Curvas de color** que entran desde las esquinas (los "swooshes"
  naranjas de la referencia 1), aquí en amarillo y rojo de marca.
- **Fotos de comida en círculo** y en mosaico (las galerías de "Food
  Gallery" y "Special Menu").
- **Fotos protagonistas que se salen del marco** (la hamburguesa de la
  portada y del cierre).
- Cierre tipo **"Thank you / Get in touch"**.
- De la referencia 3: palabra clave del título en **color de acento**
  ("OUR FOOD **MENU**") y títulos en mayúsculas condensadas.

### Paleta (la misma del frontend, `tailwind.config.js`)

| Token | Hex | Uso |
|---|---|---|
| `amarillo` | `#FFC700` | Curvas, resaltados, la alita |
| `amarillo-claro` | `#FFE25C` | Brillos, fondos suaves |
| `rojo` | `#B01E28` | Acento de títulos, botones, alertas |
| `ladrillo` | `#7E1319` | Rojo oscuro, sombras del rojo |
| `carbon` | `#14110F` | Texto, contornos, secciones oscuras |
| `grafito` | `#2A2522` | Fondos oscuros secundarios |
| `papel` | `#FFFCF4` | Fondo principal (papel encerado) |
| `masa` | `#EFE3C8` | Bordes, fondos de tarjeta |
| `verde` | `#2F6B3A` | Estados "OK", RESOLVED, Synced |

**Sombras de cartel:** planas y duras (`0 6px 0 #14110F`), sin difuminado
tipo SaaS. Bordes de 2–3 px en carbón.

### Tipografía (la misma del frontend)

- **Archivo Black**: títulos grandes, mayúsculas.
- **Archivo** (400/600/800): texto.
- **Roboto Mono**: comandos, PromQL, nombres de servicio.

Las fuentes están en `vendor/fonts/`, así que **no dependen de internet**.

### Imágenes

- Las **24 fotos del menú** están en `assets/menu/` (copiadas de
  `pollos-app/frontend/public/images/menu/`, mismo nombre que el `handle`
  del catálogo).
- Pendiente (opcional): capturas reales de Grafana, Argo CD, Tekton y
  Telegram en `assets/evidencias/` para reemplazar los mockups.

---

## 3. Animación

**Librerías** (en `vendor/`, sin CDN para que funcione sin red):

- **GSAP 3.12.5** + **ScrollTrigger** + **ScrollToPlugin**.

### La alita que te acompaña

- Una **alita ilustrada en SVG** (colores de marca, contorno de cartel) fija
  en la pantalla.
- **Viaja con el scroll:** cada sección declara dónde quiere a la alita con
  `data-wing="x,y,escala,rotación"` (x en `vw`, y en `vh`, desde el centro).
  Una línea de tiempo con `scrub` la mueve entre esos puntos, así que
  avanza y retrocede exactamente con el scroll, con un poco de retraso
  ("se viene con nosotros").
- **Reacciona a la velocidad del scroll:** se inclina y se estira un poco
  cuando el scroll es rápido.
- **Flota** suavemente cuando no hay scroll.
- Momentos especiales: entra rebotando en la portada, se pone gris en "El
  problema", da una vuelta completa en "Los números" y queda gigante en el
  cierre.
- Va **detrás de las tarjetas** y **delante de las curvas de fondo**, para
  no tapar el texto.

### Entradas por sección

- Elementos con `data-anim` entran (fade + subir) en cascada al llegar a la
  sección y se revierten al regresar.
- Fotos del menú: aparecen girando desde escala 0 en cascada.
- Diagramas: las líneas se dibujan solas (`stroke-dashoffset`) y un "paquete"
  recorre el flujo de pedido y el pipeline CI/CD.
- Contadores: los números suben de 0 a su valor.
- Alerta de Telegram: aparece como mensaje entrante (FIRING) y luego cambia
  a RESOLVED.
- Respeta `prefers-reduced-motion`: sin scrub ni movimientos grandes.

### Navegación para presentar

- Rueda / trackpad: avanza una pantalla y se acomoda sola (snap).
- **↓ → Espacio Re Pág**: siguiente · **↑ ← Av Pág**: anterior ·
  **Inicio / Fin**.
- **N**: muestra u oculta las notas del orador de la sección actual.
- **F**: pantalla completa.
- Puntos de navegación a la derecha, barra de progreso arriba y contador
  `03 / 15` abajo.

---

## 4. Guion de secciones

Cada sección = 1 pantalla. Quién presenta: **Int. 1 = David Sánchez** (backend y CI), **Int. 2 = Alfonso Zendejas** (frontend y marca), **Int. 3 = Aldo Gutiérrez** (plataforma y observabilidad). El guion palabra por palabra está en [PITCH.md](PITCH.md).

| # | Sección | Quién | Contenido | Animación |
|---|---|---|---|---|
| 01 | **Portada** | Int. 2 | "Los Pollos Hermanos" · *La tienda que nunca deja de vender* · Proyecto Final DevOps 2026 · nombres del equipo | Alita entra rebotando, fotos en círculo orbitan |
| 02 | **El problema** | Int. 2 | Un restaurante en línea pierde dinero cuando: el sistema se cae en hora pico, cada despliegue es manual y da miedo, y nadie sabe qué falló hasta que el cliente se queja | Alita gris, tarjetas de dolor caen |
| 03 | **La solución** | Int. 2 | Las 3 promesas (sigue vendiendo, se despliega sola, se ve todo). *Tekton construye, Argo CD despliega* | Alita recupera color |
| 04 | **El menú** | Int. 2 | 24 platillos en 4 categorías (Entradas, Platos fuertes, Bebidas, Postres), precios en MXN | Galería en círculos, cascada |
| 05 | **El recorrido del cliente** | Int. 2 | Menú → carrito → checkout → "¿Dónde está mi pedido?" (`recibido → preparando → listo → entregado`) · Para llevar $0 / A domicilio $35 · 1 punto por cada $10 | Pasos que se encienden en secuencia |
| 06 | **Arquitectura** | Int. 1 | 4 microservicios + worker, PostgreSQL 16 (1 servidor, 3 esquemas, 3 usuarios), Redis 7.4. Flujo síncrono (checkout) y asíncrono (`order.placed` → cocina y lealtad) | Líneas que se dibujan, paquete viajando |
| 07 | **Nunca deja de vender** | Int. 1 | Si cocina o lealtad caen, el checkout sigue: timeout 2 s, 3 reintentos con backoff, idempotencia por `orderId`, el error queda en el log con su `trace_id` | Cocina se pone roja, checkout sigue verde |
| 08 | **Por qué Node.js** | Int. 1 | Un solo lenguaje, Medusa trae el e-commerce completo, OTel maduro. Saleor descartado (GraphQL-first, más pesado). Costo: imagen de ~1 GB, mitigado con caché | Comparativa lado a lado |
| 09 | **La plataforma** | Int. 3 | 3 nodos en VirtualBox (Rocky Linux, Kubernetes 1.31), NFS, Ingress `nip.io`, Sealed Secrets, PVCs. Versiones fijadas | Nodos que se encienden |
| 10 | **De commit a producción** | Int. 1 | `git push` → smee.io → gosmee → Tekton (clone → test → Kaniko → update-gitops) → commit `ci(svc): SHA` → Argo CD → pods. Imagen con tag = SHA, nunca `:latest`. Sync-waves | Paquete recorre el pipeline |
| 11 | **Lo vemos todo** | Int. 3 | Métricas → Prometheus, logs → Alloy → Loki, trazas → Tempo, todo en Grafana; log ↔ traza con un clic. 6 alertas a Telegram. Comparación vs Proyecto 3 (Fluent Bit + OpenSearch + Jaeger) | Mensaje de Telegram entrante |
| 12 | **Las demos** | Todos | Demo 1 (commit → producción), 2a (borrar `postgres-0`), 2b (self-heal), 3 (caos → Grafana → Loki → Tempo → Telegram) | Tarjetas con tiempos |
| 13 | **Los números** | Int. 2 | Ver §5 | Contadores; alita da una vuelta |
| 14 | **El equipo y lo que sigue** | Todos | Roles · Con más presupuesto: BD gestionada con réplica, staging, pago real, nube con autoescalado de nodos | — |
| 15 | **Gracias** | Todos | "¡Buen provecho!" · preguntas · links a los repos | Alita gigante al centro |

### Orden real en vivo (de `docs/equipo/06-como-correr-las-demos.md`)

1. **Minuto 0:** arrancar Demo 1 (merge del cambio del frontend) y Demo 3
   (commit de caos + Job de k6). Corren solas mientras se presenta.
2. Secciones 01–05 (problema, marca, tienda).
3. Demo 2a y 2b en vivo (~2 min).
4. Demo 3: para entonces ya hay errores en Grafana; la alerta llega a los
   ~6 min.
5. Revert de la Demo 3 y explicar arquitectura mientras llega RESOLVED.
6. Demo 1: el PipelineRun ya terminó; mostrar Tekton y el cambio en la tienda.

---

## 5. Datos reales para el pitch

Medidos en el clúster (no son promesas de la propuesta).

| Dato | Valor | Fuente |
|---|---|---|
| Microservicios | 4 (`frontend`, `svc-tienda`, `svc-cocina`, `svc-lealtad`) + `svc-tienda-worker` | PROPUESTA §3 |
| Réplicas | frontend 2 (HPA 2–5), svc-tienda 2, worker 1, cocina 2, lealtad 1 | Manual técnico |
| Platillos | 24 en 4 categorías | seed |
| Nodos | 3 Ready (master 3 GB, 2 workers 5 GB) | Manual técnico |
| Kubernetes real | 1.31.14 sobre Rocky Linux 10.2 | Manual técnico |
| `postgres-0` borrado → de vuelta | **~7 s**, con los pedidos intactos | Demo 2a probada |
| Self-heal | `scale --replicas=5` → Argo CD lo regresa a 1 en ~5 s (medido el 2026-12-04) | Demo 2b |
| Commit → producción (frontend) | **~10–11 min** (build con caché 9:20 + ~1 min de sync). Meta original < 2:30, no alcanzada: la red de las VMs baja capas de Docker Hub | Demo 1 |
| Falla → alerta en Telegram | **~6 min** (`rate[5m]` + `for: 5m`, a propósito para no alertar por un error suelto) | Demo 3 |
| RESOLVED tras el revert | ~5 min | Demo 3 |
| Cambio de config → aplicado | ~1 min (webhook a Argo CD) | Manual técnico |
| Alertas | 6 (MicroservicioCaido, PodReiniciandose, NodoNotReady, DiscoArriba80, Errores5xxAltos, SinPedidosEnHorario) | PROPUESTA §7 |
| Dashboards | 3 (Infraestructura, Aplicación, Negocio) | monitoring/dashboards |
| Secretos en Git en texto plano | **0** (todo con Sealed Secrets) | — |
| RAM de observabilidad | ~1.5 GiB (Alloy + Loki + Tempo) vs varios GiB del stack OpenSearch | PROPUESTA §8 |
| Puntos de lealtad | `floor(total / 10)` | svc-lealtad |
| Horario de servicio | 12:00–22:00 CDMX (18:00–04:00 UTC) | PROPUESTA §1 |

> **Ojo con la versión de Kubernetes:** la propuesta y `AGENTS.md` dicen
> 1.28 (clúster de clase); el clúster que de verdad corre es **1.31.14**. La
> presentación usa el dato real.

### Versiones fijadas (para la sección de plataforma)

Tekton Pipelines v0.62.9 · Triggers v0.29.2 · Dashboard v0.51.0 · Argo CD
v2.14.21 · kube-prometheus-stack 72.9.1 · Loki 6.55.0 · Tempo 1.24.4 · Alloy
1.16.0 · Sealed Secrets 2.22.0 · Kaniko v1.23.2 · PostgreSQL 16 · Redis 7.4 ·
Node.js 22 · Medusa 2.23.1.

### Puntos extra que se presumen

App-of-Apps · Sealed Secrets · Tekton Dashboard expuesto · HPA con prueba de
carga k6.

---

## 6. Pendientes antes de presentar

- [x] Nombres reales de los 3 integrantes (en `index.html`, secciones 01 y 14).
- [ ] Capturas reales en `assets/evidencias/` (opcional, para reemplazar
      mockups).
- [ ] Tiempos del último ensayo (sección 13) si cambian.
- [ ] Probar en el proyector del salón: resolución y que el scroll del
      control remoto funcione (Re Pág / Av Pág).

## 7. Reglas de este repo

- **Cero datos privados:** nada de tokens, contraseñas, IPs de Tailscale ni
  correos. Las IPs host-only `192.168.56.101/.102/.103` sí se permiten (igual
  que en el repo del proyecto).
- Todo funciona **sin internet**: librerías, fuentes e imágenes en el repo.
- Abrir `index.html` directo en el navegador basta; no hay build.
