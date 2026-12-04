/* Los Pollos Hermanos — animaciones de la presentación (GSAP + ScrollTrigger).
   Cada <section class="screen"> declara dónde quiere a la alita:
   data-wing="x,y,escala,rotación,gris"  (x en vw, y en vh, desde el centro). */

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sections = gsap.utils.toArray(".screen");
const wing = document.getElementById("wing");
const wingTilt = document.getElementById("wing-tilt");
const wingBob = document.getElementById("wing-bob");

/* ------------------------------------------------------------------
   1. La alita viaja con el scroll
   ------------------------------------------------------------------ */

const estadoAlita = (sec) => {
  const [x, y, s, r, gris] = sec.dataset.wing.split(",").map(Number);
  return {
    x: () => (x * window.innerWidth) / 100,
    y: () => (y * window.innerHeight) / 100,
    scale: s,
    rotation: r,
    filter: `grayscale(${gris}) brightness(${gris ? 0.85 : 1})`,
  };
};

gsap.set(wing, { xPercent: -50, yPercent: -50, ...estadoAlita(sections[0]) });

const viaje = gsap.timeline({
  defaults: { ease: "power1.inOut", duration: 1 },
  scrollTrigger: {
    trigger: "main",
    start: "top top",
    end: "bottom bottom",
    scrub: reduce ? true : 1.1, // el retraso hace que "se venga con nosotros"
    invalidateOnRefresh: true,
  },
});
sections.slice(1).forEach((sec) => viaje.to(wing, estadoAlita(sec)));

/* Se inclina y se estira según la velocidad del scroll. */
if (!reduce) {
  let regreso;
  ScrollTrigger.create({
    onUpdate(self) {
      const v = gsap.utils.clamp(-1, 1, self.getVelocity() / 3000);
      gsap.to(wingTilt, { rotation: v * 22, scaleY: 1 + Math.abs(v) * 0.14, scaleX: 1 - Math.abs(v) * 0.07, duration: 0.25, overwrite: "auto" });
      clearTimeout(regreso);
      regreso = setTimeout(() => gsap.to(wingTilt, { rotation: 0, scaleX: 1, scaleY: 1, duration: 0.9, ease: "elastic.out(1, 0.35)" }), 140);
    },
  });

  /* Flota cuando no hay scroll. */
  gsap.to(wingBob, { y: -14, rotation: 4, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1 });

  /* Entrada en la portada: cae rebotando. */
  if (window.scrollY < 10) {
    gsap.from(wingTilt, { y: () => -window.innerHeight, rotation: -120, duration: 1.4, ease: "bounce.out", delay: 0.3 });
  }
}

/* Cara triste en "El problema". */
ScrollTrigger.create({
  trigger: "#problema",
  start: "top 55%",
  end: "bottom 45%",
  toggleClass: { targets: wing, className: "is-triste" },
});

/* ------------------------------------------------------------------
   2. Entradas por sección
   ------------------------------------------------------------------ */

const entrada = {
  default: { y: 40, opacity: 0, duration: 0.7, ease: "power3.out" },
  caer: { y: -120, rotation: () => gsap.utils.random(-8, 8), opacity: 0, duration: 0.9, ease: "bounce.out" },
  pop: { scale: 0, rotation: -120, opacity: 0, duration: 0.55, ease: "back.out(2)" },
  nodo: { scale: 0.6, opacity: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" },
};

sections.forEach((sec) => {
  const tl = gsap.timeline({ paused: true });

  const grupos = { default: [], caer: [], pop: [], nodo: [] };
  sec.querySelectorAll("[data-anim]").forEach((el) => {
    const tipo = el.dataset.anim || "default";
    (grupos[tipo] || grupos.default).push(el);
  });

  if (grupos.default.length) tl.from(grupos.default, { ...entrada.default, stagger: 0.09 }, 0);
  if (grupos.caer.length) tl.from(grupos.caer, { ...entrada.caer, stagger: 0.15 }, 0.25);
  if (grupos.nodo.length) tl.from(grupos.nodo, { ...entrada.nodo, stagger: 0.07 }, 0.2);
  if (grupos.pop.length) tl.from(grupos.pop, { ...entrada.pop, stagger: { each: 0.035, from: "random" } }, 0.3);

  /* Líneas del diagrama que se dibujan solas. */
  sec.querySelectorAll(".draw").forEach((p, i) => {
    const largo = p.getTotalLength();
    gsap.set(p, { strokeDasharray: largo, strokeDashoffset: largo });
    tl.to(p, { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, 0.5 + i * 0.12);
  });

  /* Contadores. */
  sec.querySelectorAll("[data-count]").forEach((el, i) => {
    const obj = { v: 0 };
    tl.to(obj, { v: +el.dataset.count, duration: 1.4, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(obj.v)) }, 0.3 + i * 0.08);
  });

  ScrollTrigger.create({
    trigger: sec,
    start: "top 60%",
    end: "bottom 40%",
    onEnter: () => tl.play(),
    onEnterBack: () => tl.play(),
    onLeaveBack: () => tl.reverse(),
  });

  if (reduce) tl.progress(1);
});

/* Curvas de fondo con parallax. */
if (!reduce) {
  gsap.utils.toArray("[data-parallax]").forEach((el) => {
    gsap.fromTo(el, { y: -+el.dataset.parallax }, {
      y: +el.dataset.parallax,
      ease: "none",
      scrollTrigger: { trigger: el.closest(".screen"), start: "top bottom", end: "bottom top", scrub: true },
    });
  });
}

/* Bucle que solo corre mientras su sección está en pantalla. */
const mientrasSeVe = (selector, tl) => {
  ScrollTrigger.create({
    trigger: selector,
    start: "top 70%",
    end: "bottom 30%",
    onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
  });
};

/* ------------------------------------------------------------------
   3. 05 Recorrido: estados del pedido
   ------------------------------------------------------------------ */
{
  const pasos = gsap.utils.toArray("#recorrido .paso");
  const estados = gsap.utils.toArray("#recorrido .tracker-estados span");
  const fill = document.querySelector("#recorrido .tracker-fill");
  const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1 });
  tl.set(fill, { width: "0%" });
  estados.forEach((e, i) => {
    tl.call(() => {
      estados.forEach((x, j) => x.classList.toggle("is-on", j <= i));
      pasos.forEach((p, j) => p.classList.toggle("is-on", j === i));
    });
    tl.to(fill, { width: `${(i + 1) * 25}%`, duration: 1.1, ease: "power2.inOut" });
    tl.to({}, { duration: 0.5 });
  });
  tl.call(() => { estados.forEach((x) => x.classList.remove("is-on")); pasos.forEach((p) => p.classList.remove("is-on")); });
  mientrasSeVe("#recorrido", tl);
}

/* ------------------------------------------------------------------
   4. 07 Resiliencia: cocina se cae, la caja sigue cobrando
   ------------------------------------------------------------------ */
{
  const cocina = document.querySelector("#resiliencia .sim-cocina");
  const estado = cocina.querySelector(".estado");
  const reintentos = gsap.utils.toArray("#resiliencia .reintentos span");
  const log = document.querySelector("#resiliencia .sim-log");
  const pedidos = document.querySelector("#resiliencia .sim-pedidos");
  let n = 128;
  const traza = () => Array.from({ length: 32 }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");

  const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.8 });
  tl.call(() => {
    cocina.classList.remove("is-caido");
    estado.textContent = "200 OK";
    reintentos.forEach((r) => r.classList.remove("is-on"));
    log.innerHTML = `<span class="k">{"level":"info","service":"svc-tienda-worker","msg":"comanda enviada"}</span>`;
  });
  tl.to({}, { duration: 1.2 });
  tl.call(() => { cocina.classList.add("is-caido"); estado.textContent = "caído"; });
  tl.fromTo(cocina, { x: -6 }, { x: 6, duration: 0.06, repeat: 5, yoyo: true, clearProps: "x" });
  reintentos.forEach((r, i) => {
    tl.to({}, { duration: 0.5 * 2 ** i * 0.6 });
    tl.call(() => r.classList.add("is-on"));
    tl.fromTo(r, { scale: 1.5 }, { scale: 1, duration: 0.3, ease: "back.out(3)" });
  });
  tl.call(() => {
    log.innerHTML = `<span class="e">{"level":"error","service":"svc-tienda-worker","msg":"svc-cocina no respondió tras 3 reintentos","trace_id":"${traza()}"}</span>`;
  });
  tl.to({}, { duration: 2.4 });
  mientrasSeVe("#resiliencia", tl);

  /* El contador de pedidos nunca se detiene. */
  const ventas = gsap.timeline({ paused: true, repeat: -1 });
  ventas.to({}, { duration: 0.9 }).call(() => {
    pedidos.textContent = ++n;
    gsap.fromTo(pedidos, { scale: 1.25 }, { scale: 1, duration: 0.35, ease: "back.out(3)" });
  });
  mientrasSeVe("#resiliencia", ventas);
}

/* ------------------------------------------------------------------
   5. 09 Plataforma: los nodos se ponen Ready
   ------------------------------------------------------------------ */
{
  const nodos = gsap.utils.toArray("#plataforma .nodo-k8s");
  ScrollTrigger.create({
    trigger: "#plataforma",
    start: "top 55%",
    onEnter: () => nodos.forEach((n, i) => setTimeout(() => n.classList.add("is-ready"), 700 + i * 450)),
    onLeaveBack: () => nodos.forEach((n) => n.classList.remove("is-ready")),
  });
}

/* ------------------------------------------------------------------
   6. 10 CI/CD: el paquete recorre el pipeline
   ------------------------------------------------------------------ */
{
  const pasos = gsap.utils.toArray("#cicd .pipe-step");
  const paquete = document.querySelector("#cicd .pipe-paquete");
  const tareas = gsap.utils.toArray("#cicd .tekton-tareas span");
  const centro = (el) => {
    const bola = el.querySelector(".bola");
    return bola.offsetLeft + bola.offsetWidth / 2 - paquete.offsetWidth / 2;
  };

  const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.2 });
  tl.call(() => { pasos.forEach((p) => p.classList.remove("is-on", "is-done")); tareas.forEach((t) => t.classList.remove("is-on")); });
  tl.set(paquete, { x: () => centro(pasos[0]), opacity: 1 });
  pasos.forEach((p, i) => {
    if (i > 0) tl.to(paquete, { x: () => centro(p), duration: 0.6, ease: "power2.inOut" });
    tl.call(() => { pasos.forEach((q, j) => { q.classList.toggle("is-on", j === i); q.classList.toggle("is-done", j < i); }); });
    if (p.classList.contains("pipe-tekton")) {
      tareas.forEach((t) => { tl.call(() => t.classList.add("is-on")); tl.to({}, { duration: 0.35 }); });
    } else {
      tl.to({}, { duration: 0.35 });
    }
  });
  tl.to(paquete, { scale: 1.8, opacity: 0, duration: 0.4 });
  tl.set(paquete, { scale: 1 });
  mientrasSeVe("#cicd", tl);
}

/* ------------------------------------------------------------------
   7. 11 Observabilidad: llega la alerta y luego se resuelve
   ------------------------------------------------------------------ */
{
  const fire = document.querySelector("#observabilidad .msg-fire");
  const escribiendo = document.querySelector("#observabilidad .escribiendo");
  const ok = document.querySelector("#observabilidad .msg-ok");
  gsap.set([fire, escribiendo, ok], { opacity: 0, y: 20 });

  const tl = gsap.timeline({ paused: true });
  tl.to(fire, { opacity: 1, y: 0, duration: 0.5, ease: "back.out(2)" }, 1)
    .fromTo(fire, { x: -4 }, { x: 4, duration: 0.07, repeat: 5, yoyo: true, clearProps: "x" })
    .to(escribiendo, { opacity: 1, y: 0, duration: 0.3 }, "+=1.2")
    .to(escribiendo, { opacity: 0, duration: 0.2 }, "+=1.6")
    .to(ok, { opacity: 1, y: 0, duration: 0.5, ease: "back.out(2)" });

  ScrollTrigger.create({
    trigger: "#observabilidad",
    start: "top 55%",
    onEnter: () => tl.restart(),
    onEnterBack: () => tl.restart(),
    onLeaveBack: () => tl.pause(0),
  });
}

/* ------------------------------------------------------------------
   8. Navegación para presentar
   ------------------------------------------------------------------ */

const puntos = document.querySelector(".puntos");
const contador = document.querySelector(".contador-slide");
const progreso = document.querySelector(".progreso");
const panelNotas = document.querySelector(".notas-panel");
const total = sections.length;
const pad = (n) => String(n).padStart(2, "0");

sections.forEach((sec, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", sec.dataset.title);
  b.innerHTML = `<span>${pad(i + 1)} · ${sec.dataset.title}</span>`;
  b.addEventListener("click", () => irA(i));
  puntos.appendChild(b);
});
const botones = [...puntos.children];

const actual = () => Math.round(window.scrollY / window.innerHeight);
const irA = (i) => {
  const destino = gsap.utils.clamp(0, total - 1, i);
  window.scrollTo({ top: sections[destino].offsetTop, behavior: reduce ? "instant" : "smooth" });
};

const pintarUI = () => {
  const i = gsap.utils.clamp(0, total - 1, actual());
  botones.forEach((b, j) => b.classList.toggle("is-on", j === i));
  contador.innerHTML = `<b>${pad(i + 1)}</b> / ${pad(total)}`;
  const notas = sections[i].querySelector(".notas");
  panelNotas.querySelector(".notas-titulo").textContent = sections[i].dataset.title;
  panelNotas.querySelector(".notas-texto").textContent = notas ? notas.textContent : "";
  if (history.replaceState) history.replaceState(null, "", `#${pad(i + 1)}`);
};

ScrollTrigger.create({
  trigger: "main",
  start: "top top",
  end: "bottom bottom",
  onUpdate: (self) => gsap.set(progreso, { scaleX: self.progress }),
});
window.addEventListener("scroll", pintarUI, { passive: true });

window.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const i = actual();
  switch (e.key) {
    case "ArrowDown": case "ArrowRight": case "PageDown": case " ":
      e.preventDefault(); irA(i + 1); break;
    case "ArrowUp": case "ArrowLeft": case "PageUp":
      e.preventDefault(); irA(i - 1); break;
    case "Home": e.preventDefault(); irA(0); break;
    case "End": e.preventDefault(); irA(total - 1); break;
    case "n": case "N": panelNotas.classList.toggle("is-open"); break;
    case "f": case "F":
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
      break;
  }
});

/* Abrir directo en una sección: index.html#07 */
const inicial = parseInt(location.hash.slice(1), 10);
if (inicial > 1 && inicial <= total) {
  window.addEventListener("load", () => {
    window.scrollTo({ top: sections[inicial - 1].offsetTop, behavior: "instant" });
    ScrollTrigger.refresh();
  });
}

pintarUI();
