# Pitch de venta: Los Pollos Hermanos

> **La frase que todos deben recordar al salir:**
> *"Una tienda que nunca deja de vender."*
>
> **La frase técnica que el profesor debe recordar:**
> *"Tekton construye, Argo CD despliega."*

No le vendemos un proyecto escolar al profesor. Le vendemos **la tienda
en línea de un restaurante a su dueño**. Esa persona no quiere oír de pods:
quiere saber que no va a perder pedidos, que puede cambiar el menú sin
miedo y que se va a enterar antes que el cliente cuando algo falle. Cada
cosa técnica que digamos tiene que responder a una de esas tres
preocupaciones.

| Quién | Frente | Habla en |
|---|---|---|
| **Alfonso Zendejas** | Frontend y marca | Hook, problema, solución, menú, recorrido y números |
| **David Sánchez** | Backend y CI | Arquitectura, resiliencia, Node.js, CI/CD y Demo 1 |
| **Aldo Gutiérrez** | Plataforma y observabilidad | Plataforma, Demos 2 y 3, observabilidad y cierre |

Duración estimada: **~20 min + preguntas**. Si el profesor da menos tiempo,
recorta lo marcado con ✂️.

---

## 0. Antes de entrar (5 min antes)

**Aldo**
- [ ] Commit en `pollos-gitops` con `CHAOS_ERROR_RATE: "0.3"` en `svc-cocina`
      y lanzar el Job de k6. **Esto es el hook: tiene que estar corriendo
      antes de decir la primera palabra.**
- [ ] Pestañas abiertas: Argo CD, Grafana (dashboard de Aplicación),
      Explore de Loki, terminal con `kubectl`, Telegram con el volumen
      **alto**.

**David**
- [ ] Merge del cambio visible del frontend (banner o versión). El
      PipelineRun tarda ~10 min, así que arranca ahora.
- [ ] Pestañas: Tekton Dashboard y la tienda.

**Alfonso**
- [ ] Presentación abierta en `index.html`, en pantalla completa (**F**).
- [ ] Tienda abierta en otra pestaña: `pollos.192.168.56.101.nip.io`.
- [ ] Video de respaldo a la mano por si falla la red.

---

## 1. Hook (0:00 – 0:45) · Alfonso · sección 01

*Sin saludar primero. Se empieza directo, en voz baja, y se sube.*

> "Viernes, 8:40 de la noche. Hora pico. Hay cuarenta personas con pollo en
> el carrito… y el servidor se cae.
>
> *(pausa de dos segundos)*
>
> Para un restaurante eso no es un error técnico: es dinero que se va al de
> enfrente.
>
> Ahora, algo que no saben: hace cinco minutos, mientras ustedes se
> sentaban, Aldo rompió a propósito una parte de nuestra tienda. En este
> momento casi una de cada tres consultas a la cocina está fallando.
>
> Y aun así… *(señalar la pantalla)* la tienda sigue vendiendo.
>
> Somos David, Aldo y yo, Alfonso. Somos **Los Pollos Hermanos**, y en los
> próximos veinte minutos les vamos a vender una tienda que nunca deja de
> vender."

**Por qué funciona:** abre con una escena que cualquiera entiende, deja una
tensión real abierta (la falla está pasando *ahora*) y promete resolverla.
Esa tensión se cierra en la Demo 3.

---

## 2. El problema (0:45 – 1:45) · Alfonso · sección 02

*La alita se pone gris y triste. Aprovéchalo.*

> "Hasta la alita se pone triste. Hablamos con la lógica de cualquier dueño
> de restaurante en línea, y le duelen tres cosas:
>
> **Uno: se cae en hora pico.** Un solo servidor; si falla a la hora de la
> comida, nadie compra.
>
> **Dos: desplegar da miedo.** Cada cambio es a mano, sin historial y sin
> botón de regresar.
>
> **Tres: nadie sabe qué pasó.** Te enteras cuando el cliente se queja, no
> cuando empieza la falla.
>
> Cada minuto caído es un pedido perdido."

⚠️ El ticket "502 · 37 carritos abandonados" es **ilustrativo**. No lo
presentes como un dato medido.

---

## 3. La solución (1:45 – 2:45) · Alfonso · sección 03

*La alita recupera el color.*

> "Así que construimos una tienda que hace tres promesas, una por cada
> dolor:
>
> **Sigue vendiendo.** Si se cae la cocina o el programa de puntos, el
> checkout sigue cobrando.
>
> **Se despliega sola.** Un commit llega a producción sin que nadie toque
> el servidor.
>
> **Se ve todo.** Si algo falla, Telegram nos avisa antes que el cliente.
>
> Y no se las vamos a contar: cada promesa tiene una demo en vivo. Ya hay
> dos corriendo desde antes de empezar."

---

## 4. El menú y el recorrido (2:45 – 4:15) · Alfonso · secciones 04 y 05

> "Esto es lo que vendemos: 24 platillos en cuatro categorías, con precios
> reales en pesos. Todo esto lo carga un seed automático: región México,
> envío, pago, categorías. Nadie lo dio de alta a mano.
>
> El cliente hace lo de siempre: menú, carrito, pago… y lo que más le
> importa: **¿dónde está mi pedido?** Recibido, preparando, listo,
> entregado. Para llevar es gratis, a domicilio $35, y por cada diez pesos
> gana un punto de lealtad."

✂️ Si sobra tiempo, haz un pedido en vivo en la tienda. Si no, sigue.

**Pase:** "¿Y cómo se logra que esto no se caiga? Eso lo construyó David."

---

## 5. Arquitectura (4:15 – 5:30) · David · sección 06

> "Detrás de esa tienda hay cuatro microservicios. El **frontend** en
> Next.js. **svc-tienda**, que es Medusa: el menú y los pedidos. **Cocina**,
> que sigue el pedido. Y **lealtad**, que da los puntos.
>
> Fíjense en las dos líneas. La roja es la compra: frontend, tienda, base de
> datos. Es síncrona; tiene que salir bien sí o sí.
>
> La punteada es todo lo demás. Cuando se confirma un pedido, Medusa publica
> un evento en Redis y un worker avisa a cocina y a lealtad **después**. Si
> ellos tardan, el cliente no espera.
>
> Una sola base de datos PostgreSQL, pero tres esquemas con tres usuarios.
> Cocina no puede tocar los datos de la tienda, ni al revés."

---

## 6. Nunca deja de vender (5:30 – 6:30) · David · sección 07

*Aquí se cierra la mitad del hook.*

> "¿Se acuerdan de lo que Aldo rompió al principio? Esto es lo que está
> pasando.
>
> Cocina se cae. La tienda le habla con un timeout de dos segundos, lo
> reintenta tres veces con espera creciente, y si no responde, deja el
> error en el log con su `trace_id` y **sigue**. El pedido ya está cobrado
> y no se revierte.
>
> Y como cada pedido tiene un ID único, si un reintento llega dos veces,
> cocina no lo duplica.
>
> Ese contador de la derecha no se detiene. Para eso existen los
> microservicios: **que la venta no dependa de nadie más.**"

---

## 7. Por qué Node.js (6:30 – 7:15) · David · sección 08

*Este punto vale en la rúbrica. Que no se salte.*

> "El enunciado sugiere Python y permite otro lenguaje si se justifica. Esta
> es nuestra justificación.
>
> Un solo lenguaje en los cuatro servicios: un toolchain, un SDK de trazas,
> una forma de probar. Medusa nos dio el e-commerce completo, con carrito,
> checkout y panel de admin. Y la observabilidad en Node está madura.
>
> Evaluamos Saleor en Python: es GraphQL-first, más pesado de operar, y
> el frontend seguiría siendo Node. Íbamos a tener dos lenguajes de todos
> modos.
>
> ¿Qué nos costó? La imagen de Medusa pesa cerca de un giga. Lo mitigamos
> con caché de capas."

**Pase:** "Todo esto tiene que vivir en algún lado. Aldo."

---

## 8. La plataforma (7:15 – 8:30) · Aldo · sección 09

*Este punto también vale en la rúbrica: la justificación de la opción B.*

> "Tres nodos en VirtualBox, los tres Ready: un control plane que también
> sirve el NFS de los volúmenes, y dos workers. Kubernetes 1.31.
>
> Elegimos la **opción B**, el clúster de clase, por cuatro razones:
> **tiempo**, porque nos ahorró una semana de instalación; **riesgo**,
> porque ya estaba probado en el curso; **costo**, porque no hay VMs nuevas;
> y **control**, porque cada cambio está documentado. Lo que sacrificamos
> son las versiones más nuevas de las herramientas.
>
> Todas las versiones están fijadas, así que se puede reinstalar igual. Y lo
> más importante: después del primer `kubectl apply` de `root.yaml`, **nadie
> vuelve a tocar el clúster a mano**. Todo entra por Git."

⚠️ Si preguntan: la propuesta decía 1.28. El clúster real corre
**1.31.14** y las versiones se validaron contra él. Di el dato real.

---

## 9. Demo 2 en vivo (8:30 – 10:30) · Aldo

**2a · Persistencia**

> "Voy a hacer lo que ningún administrador quiere hacer en producción:
> borrar la base de datos."

```bash
kubectl -n tienda delete pod postgres-0
```

> "…y en unos siete segundos está de vuelta, con el mismo volumen. El pedido
> que vieron sigue ahí. **No perdemos datos.**"

**2b · Self-heal**

> "Ahora alguien entra al clúster y escala lealtad a mano a cinco réplicas."

```bash
kubectl -n tienda scale deploy/svc-lealtad --replicas=5
```

> "Argo CD lo marca OutOfSync y en unos **cinco segundos** lo regresa a una,
> porque eso es lo que dice Git. En este clúster, **Git manda**."

🔔 **Si suena Telegram durante cualquier sección**, para un segundo y di:
*"Ese es el clúster avisándonos de lo que rompimos al principio. Ahorita
llegamos ahí."* Es el mejor momento de la presentación: no lo
desperdicies.

---

## 10. De commit a producción (10:30 – 12:30) · David · sección 10 + Demo 1

> "Segunda promesa: se despliega sola. Antes de empezar hice merge de un
> cambio en el frontend. Nadie ha tocado el servidor desde entonces.
>
> El push dispara un webhook que llega por smee.io, sin abrir puertos.
> Tekton clona, corre las pruebas, construye la imagen con Kaniko sin
> contenedores privilegiados y la etiqueta con el **SHA del commit**. Nunca
> `:latest`: siempre sabemos exactamente qué corre y podemos regresar.
>
> Luego Tekton no toca nuestro código: hace un commit en el **otro**
> repositorio, el de GitOps, cambiando solo el tag. Argo CD lo ve y
> despliega. **Tekton construye, Argo CD despliega.**
>
> Y solo se construye lo que cambió: un filtro CEL por servicio."

*Mostrar:* el PipelineRun terminado en Tekton Dashboard → el commit
`ci(frontend): <SHA>` → Argo CD Synced → **el cambio en la tienda**.

> "Ese banner no estaba hace doce minutos."

⚠️ Si preguntan por qué ~10 min y no 2:30: ver *Preguntas difíciles*.

---

## 11. Observabilidad (12:30 – 13:30) · Aldo · sección 11

*Este punto vale en la rúbrica: la comparación con el Proyecto 3.*

> "Tercera promesa: se ve todo. Métricas en Prometheus, logs en Loki,
> trazas en Tempo, y todo en una sola pantalla: Grafana.
>
> Contra el stack del Proyecto 3, con OpenSearch y Jaeger: usamos alrededor
> de giga y medio de RAM en vez de varios, una interfaz en vez de dos, y
> del log a la traza es un clic. ¿Qué perdimos? Búsqueda de texto completo;
> Loki solo indexa etiquetas. Lo elegimos a propósito.
>
> Y seis alertas que llegan a Telegram con severidad, namespace y servicio."

---

## 12. Demo 3 en vivo (13:30 – 16:30) · Aldo

*Aquí se cierra el hook por completo.*

> "Esto es lo que rompí al principio."

1. **Grafana**, dashboard de Aplicación: *"Aquí están los 5xx de cocina,
   desde hace quince minutos."*
2. **Loki**: `{service="svc-cocina", level="error"}`. *"Estos son los
   errores, y cada uno trae su `trace_id`."*
3. **Clic en el `trace_id` → Tempo**: *"Y esta es la petición exacta que
   falló: frontend, cocina, base de datos. Aquí está el span en rojo."*
   Es la traza de **"¿Dónde está mi pedido?"** (`/pedido/:id`): muestra cada
   tramo con su tiempo (medido: frontend 42 ms → cocina 9 ms → `SELECT` en
   Postgres 1.3 ms). Si piden "la traza de un pedido", enseñen **esta**: cocina
   es el servicio de **pedidos** del restaurante, dueño del ciclo de vida de
   la orden (plan B de narrativa de la propuesta).
4. **Telegram**: *"Y esto llegó solo, sin que nadie viera la pantalla:
   Errores5xxAltos, crítico, tienda, svc-cocina."*

> "Lo arreglo como se arregla todo aquí: con Git."

```bash
git revert <sha-del-caos> && git push
```

> "En unos minutos llega el RESOLVED. Mientras tanto, los números."

⚠️ La alerta tarda ~6 min **a propósito** (`rate[5m]` + `for: 5m`): un
error suelto no debe despertar a nadie a las 3 a.m.

---

## 13. Los números (16:30 – 17:30) · Alfonso · sección 13

*Aquí habla otra vez Alfonso: todos tienen que hablar.*

> "Todo lo que van a ver aquí lo medimos; no son promesas.
>
> **~7 segundos** para recuperar la base de datos sin perder un pedido.
> **~10 minutos** de un commit a producción, sin tocar el servidor.
> **~6 minutos** para que una falla real llegue a Telegram.
> **~1 minuto** para aplicar un cambio de configuración.
> Y **cero** secretos en Git: todo va cifrado con Sealed Secrets."

---

## 14. El equipo y lo que sigue (17:30 – 18:30) · los tres · sección 14

Cada uno dice **una frase**, de pie y mirando al profesor:

- **David:** "Yo construí la tienda en Medusa y el pipeline que la lleva a
  producción."
- **Alfonso:** "Yo hice la tienda que ve el cliente y la marca."
- **Aldo:** "Yo hice cocina, lealtad, el clúster, GitOps y que todo se vea."

**Aldo** (o quien la sepa mejor):
> "Y sabemos dónde está el límite. Con más presupuesto pondríamos base de
> datos gestionada con réplica, un entorno de staging, pago real, nube con
> autoescalado de nodos y un registry cerca del clúster para bajar la Demo 1
> a menos de tres minutos. Además ya tenemos los extras: App-of-Apps,
> Sealed Secrets, Tekton Dashboard y HPA probado con k6."

---

## 15. Cierre (18:30 – 19:00) · Aldo · sección 15

*Idealmente el RESOLVED llega aquí. Si llega, enséñalo.*

> "Al principio les dijimos que rompimos la tienda y que seguía vendiendo.
> Lo vieron: no perdió un pedido, nos avisó sola, la encontramos en un clic
> y la arreglamos con un commit.
>
> *(señalar Telegram si ya llegó)* Y ahí está: resuelto.
>
> Eso es Los Pollos Hermanos: **una tienda que nunca deja de vender.**
>
> La tienda está abierta. Si quieren, hagan un pedido. ¿Preguntas?"

---

## Preguntas difíciles (respuestas cortas)

Responde en dos frases y regresa al mensaje. Si no sabes, di "eso lo vio
\<nombre\>" y pásale la palabra: en la rúbrica cualquiera puede ser
cuestionado.

| Pregunta | Respuesta | Quién |
|---|---|---|
| ¿Por qué Node y no Python? | Un lenguaje en los 4 servicios, Medusa trae el e-commerce completo y OTel está maduro. Saleor nos dejaba con dos lenguajes de todos modos. | David |
| La meta era 2:30 y tardan ~10 min. ¿Por qué? | Kaniko baja capas de Docker Hub por la red de las VMs; el build con caché tarda ~9 min. Con un registry local se resuelve, y lo pusimos en "con más presupuesto". | David |
| ¿Por qué tarda 6 min la alerta? | A propósito: `rate[5m]` + `for: 5m`. Un error suelto no es un incidente; 5 minutos sostenidos al 30 % sí. | Aldo |
| La propuesta dice Kubernetes 1.28. | El clúster real corre 1.31.14 y validamos las versiones contra él. Todas siguen fijadas. | Aldo |
| ¿Qué pasa si se cae Redis? | El checkout depende de Redis y Postgres; cocina y lealtad no. Son la parte que priorizamos, y con más presupuesto irían gestionados y con réplica. | David |
| ¿Por qué no escalan a 0 para la demo de caos? | Argo CD lo revierte en segundos y la alerta nunca llegaría. La falla se inyecta por commit, como cualquier cambio. | Aldo |
| ¿Dónde están las contraseñas? | Cifradas con Sealed Secrets: en Git solo está la versión cifrada, que solo el clúster puede abrir. | Aldo |
| ¿Por qué dos repositorios? | Para separar CI y CD: Tekton escribe solo en GitOps, así nunca dispara su propio webhook en bucle. | David |
| ¿Por qué microservicios para algo tan chico? | Por la sección 07: la venta no depende de cocina ni de lealtad. Si fuera un monolito, la falla de hoy habría tirado la caja. | David |
| ¿Por qué la traza del checkout de Medusa no llega hasta la BD? | Medusa no continúa el `traceparent` entrante, así que su parte sale como otra traza. La traza de un pedido de punta a punta la enseñamos con el seguimiento (`/pedido/:id`): frontend → cocina (pedidos) → Postgres. Con más tiempo: instrumentar el middleware de Medusa. | Aldo |
| ¿Loki sin full-text no es una limitación? | Sí, y la elegimos: cuesta menos RAM y, como buscamos por servicio y nivel y saltamos a la traza, no lo necesitamos. | Aldo |

---

## ⚠️ No correr el HPA antes de la Demo 3

La prueba del HPA (k6 con 50 usuarios) genera decenas de miles de trazas.
Si se corre justo antes de la Demo 3, Tempo puede reiniciarse por memoria
y el salto log → traza falla en vivo (pasó en el ensayo del 2026-12-04).
El HPA va **al final**, como extra, o se muestra con la evidencia ya medida:
2 → 5 réplicas, 34,635 peticiones y 0 % de fallas.

---

## Plan B por demo

| Si falla… | Haz esto |
|---|---|
| smee.io / webhook (Demo 1) | Lanza el PipelineRun a mano desde Tekton Dashboard y sigue el mismo guion. |
| El PipelineRun aún no termina | Muestra los pasos en curso y regresa a él después de la Demo 3. |
| No llega la alerta (Demo 3) | Muestra Grafana, Loki y Tempo de todos modos. Plan B: commit con `CRASH_ON_START: "true"` en lealtad → `MicroservicioCaido`. |
| No hay red | Pon el video de respaldo y narra encima con el mismo guion. |
| La presentación se traba | Recarga la página y escribe `#NN` al final de la URL para regresar a la sección. |

---

## Tips de venta

- **Habla de dinero y de clientes**, no de pods. Primero va el beneficio
  ("no perdemos pedidos") y luego cómo se logra ("réplicas y reintentos").
- **Repite las tres promesas** en cada demo: *"esto es 'se despliega
  sola'"*. Así el profesor ve que el pitch tiene estructura.
- **Pausa después de cada número.** "Siete segundos." *(pausa)*.
- **Los pases entre integrantes van con nombre**: "Eso lo construyó David."
  Así se ve que es un equipo, no tres exposiciones.
- **Ensáyenlo dos veces completo con cronómetro**, con las demos reales.
