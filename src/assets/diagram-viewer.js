const labels = {
  en: ["View diagram", "Close", "Zoom out", "Zoom in", "Reset zoom", "Expand"],
  es: ["Ver diagrama", "Cerrar", "Reducir", "Ampliar", "Restablecer zoom", "Expandir"],
  pt: ["Ver diagrama", "Fechar", "Diminuir", "Ampliar", "Redefinir zoom", "Expandir"],
  fr: ["Voir le schéma", "Fermer", "Réduire", "Agrandir", "Réinitialiser le zoom", "Étendre"]
};
const [view, close, minus, plus, reset, expand] = labels[document.documentElement.lang.split("-")[0]] || labels.en;
const icon = path => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${path}"/></svg>`;
const magnifier = icon("M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6M7 10h6M10 7v6");

if (window.HTMLDialogElement?.prototype.showModal) {
  for (const link of document.querySelectorAll(".visual-guide a")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.title = view;
    link.insertAdjacentHTML("beforeend", `<span class="diagram-lens">${magnifier}</span>`);
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      openViewer(link);
    });
  }
}

function openViewer(link) {
  const position = {left:window.scrollX, top:window.scrollY, behavior:"instant"};
  const original = link.querySelector("img");
  const dialog = document.createElement("dialog");
  dialog.className = "diagram-viewer";
  dialog.setAttribute("aria-labelledby", "diagram-title");
  dialog.innerHTML = `
    <div class="diagram-head">
      <strong id="diagram-title"></strong>
      <button autofocus aria-label="${close}">${icon("M6 6l12 12M6 18 18 6")}</button>
    </div>
    <div class="diagram-stage"></div>
    <p class="diagram-caption"></p>
    <div class="diagram-tools">
      <button aria-label="${minus}">${icon("M5 12h14")}</button>
      <button aria-label="${reset}" title="${reset}"><span aria-live="polite"></span></button>
      <button aria-label="${plus}">${icon("M5 12h14M12 5v14")}</button>
      <button aria-label="${expand}" aria-pressed="false">${icon("M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5")}</button>
    </div>`;
  dialog.querySelector("strong").textContent = document.querySelector("h1")?.innerText.replace(/\s+/g, " ") || view;
  dialog.querySelector(".diagram-caption").textContent = link.closest("figure").querySelector("figcaption")?.textContent || "";
  const [exit, smaller, fit, larger, full] = dialog.querySelectorAll("button");
  const stage = dialog.querySelector(".diagram-stage");
  const image = new Image();
  image.src = original.currentSrc || original.src;
  image.alt = original.alt;
  image.draggable = false;
  stage.append(image);
  document.body.append(dialog);
  dialog.showModal();
  document.documentElement.classList.add("diagram-open");

  let scale = 1, x = 0, y = 0;
  const clamp = (n, limit) => Math.max(-limit, Math.min(n, limit));
  function paint() {
    const w = stage.clientWidth, h = stage.clientHeight;
    const ratio = original.naturalWidth
      ? original.naturalWidth / original.naturalHeight
      : Number(original.getAttribute("width")) / Number(original.getAttribute("height"));
    const width = Math.min(w, h * ratio);
    x = clamp(x, Math.max(0, (width * scale - w) / 2));
    y = clamp(y, Math.max(0, (width / ratio * scale - h) / 2));
    image.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
    stage.style.cursor = scale === 1 ? "zoom-in" : "grab";
    fit.firstElementChild.textContent = Math.round(scale * 100) + "%";
    smaller.disabled = scale === 1;
    larger.disabled = scale === 3;
  }
  // Map the previous focal point onto the new one, including two-finger panning.
  function zoom(value, from = {x:0,y:0}, to = from) {
    const next = Math.max(1, Math.min(3, value));
    x = to.x + (x - from.x) * next / scale;
    y = to.y + (y - from.y) * next / scale;
    scale = next;
    paint();
  }
  const observer = new ResizeObserver(paint);
  observer.observe(stage);
  paint();
  exit.onclick = () => dialog.close();
  smaller.onclick = () => zoom(scale - .5);
  larger.onclick = () => zoom(scale + .5);
  fit.onclick = () => zoom(1);
  full.onclick = () => full.setAttribute("aria-pressed", String(dialog.classList.toggle("expanded")));
  dialog.addEventListener("close", () => {
    observer.disconnect();
    document.documentElement.classList.remove("diagram-open");
    dialog.remove();
    link.focus({preventScroll:true});
    window.scrollTo(position);
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", event => {
    const steps = {ArrowLeft:[40,0], ArrowRight:[-40,0], ArrowUp:[0,40], ArrowDown:[0,-40]};
    if (event.key === "+" || event.key === "=") zoom(scale + .5);
    else if (event.key === "-") zoom(scale - .5);
    else if (event.key === "0") zoom(1);
    else if (Object.hasOwn(steps, event.key)) {
      const [dx, dy] = steps[event.key];
      x += dx; y += dy; paint();
    } else return;
    event.preventDefault();
  });

  function point(event) {
    const rect = stage.getBoundingClientRect();
    return {x:event.clientX - rect.left - rect.width/2, y:event.clientY - rect.top - rect.height/2};
  }
  stage.addEventListener("wheel", event => {
    event.preventDefault();
    zoom(scale * Math.exp(-event.deltaY * (event.deltaMode ? .05 : .002)), point(event));
  }, {passive:false});
  stage.ondblclick = event => zoom(scale > 1 ? 1 : 2, point(event));
  const fingers = new Map();
  function gesture() {
    const [a,b = a] = fingers.values();
    return {x:(a.x+b.x)/2, y:(a.y+b.y)/2, distance:Math.hypot(a.x-b.x,a.y-b.y)};
  }
  stage.onpointerdown = event => {
    if (event.button || fingers.size >= 2) return;
    stage.setPointerCapture(event.pointerId);
    fingers.set(event.pointerId, point(event));
  };
  stage.onpointermove = event => {
    if (!fingers.has(event.pointerId)) return;
    const before = gesture();
    fingers.set(event.pointerId, point(event));
    const after = gesture();
    zoom(before.distance ? scale * after.distance / before.distance : scale, before, after);
  };
  stage.onpointerup = stage.onpointercancel = stage.onlostpointercapture = event => fingers.delete(event.pointerId);
}
