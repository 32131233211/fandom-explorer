"use strict";
const $ = (id) => document.getElementById(id);
const fields = ["category", "type", "year", "order"];
const state = {
  query: "",
  view: "all",
  detail: null,
  saved: new Set(),
  dark: false,
};
let toastTimer, detailOrigin, helpOrigin;
function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function store(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
const savedData = load("fandom.saved", []);
state.saved = new Set(
  Array.isArray(savedData)
    ? savedData.filter((id) => POSTS.some((p) => p.id === id))
    : [],
);
state.dark = load("fandom.dark", false) === true;
const normalized = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
const dateText = (s) =>
  new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(s + "T00:00:00Z"));
const categoryClass = {
  Videojuegos: "games",
  Anime: "anime",
  Películas: "movies",
  Series: "series",
};
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
function button(text, cls, action) {
  const b = el("button", cls, text);
  b.type = "button";
  b.addEventListener("click", action);
  return b;
}
function cover(p) {
  const c = el("div", "cover " + categoryClass[p.category]);
  c.setAttribute("aria-hidden", "true");
  c.append(el("span", "", p.symbol), el("small", "", p.community));
  return c;
}
function meta(p) {
  return el("div", "meta", `${p.category} · ${p.type} · ${dateText(p.date)}`);
}
function toast(text) {
  clearTimeout(toastTimer);
  $("toast").textContent = text;
  $("toast").hidden = false;
  toastTimer = setTimeout(() => ($("toast").hidden = true), 3200);
}
function saveButton(p) {
  const b = button(
    state.saved.has(p.id) ? "✓ Guardado" : "＋ Guardar",
    "save",
    () => toggleSave(p.id),
  );
  b.dataset.save = p.id;
  b.setAttribute(
    "aria-label",
    (state.saved.has(p.id) ? "Quitar de guardados: " : "Guardar: ") + p.title,
  );
  b.setAttribute("aria-pressed", String(state.saved.has(p.id)));
  return b;
}
function toggleSave(id) {
  const removing = state.saved.has(id);
  if (removing) state.saved.delete(id);
  else state.saved.add(id);
  const persistent = store("fandom.saved", [...state.saved]);
  $("savedCount").textContent = state.saved.size;
  toast(
    (removing ? "Publicación quitada de guardados." : "Publicación guardada.") +
      (persistent ? "" : " Solo durante esta sesión."),
  );
  if (state.detail) {
    document.querySelectorAll("[data-save]").forEach((b) => {
      if (b.dataset.save === id) {
        const replacement = saveButton(POSTS.find((p) => p.id === id));
        const focused = document.activeElement === b;
        b.replaceWith(replacement);
        if (focused) replacement.focus();
      }
    });
  } else {
    render();
    const b = [...document.querySelectorAll("[data-save]")].find(
      (x) => x.dataset.save === id,
    );
    (b || $("resultsTitle")).focus();
  }
}
function card(p) {
  const a = el("article", "card");
  const body = el("div", "card-body");
  const actions = el("div", "card-actions");
  const open = button("Ver publicación →", "secondary", () => showDetail(p.id));
  open.dataset.open = p.id;
  open.setAttribute("aria-label", "Ver publicación: " + p.title);
  actions.append(open, saveButton(p));
  body.append(meta(p), el("h3", "", p.title), el("p", "", p.summary), actions);
  a.append(cover(p), body);
  return a;
}
function getResults() {
  const q = normalized(state.query);
  const c = $("category").value,
    t = $("type").value,
    y = $("year").value,
    o = $("order").value;
  return POSTS.filter(
    (p) =>
      (state.view !== "saved" || state.saved.has(p.id)) &&
      (c === "all" || p.category === c) &&
      (t === "all" || p.type === t) &&
      (y === "all" || p.date.startsWith(y)) &&
      (!q ||
        normalized(
          [p.title, p.summary, p.community, p.category, p.type].join(" "),
        ).includes(q)),
  ).sort((a, b) =>
    o === "az"
      ? a.title.localeCompare(b.title, "es")
      : o === "old"
        ? a.date.localeCompare(b.date)
        : b.date.localeCompare(a.date),
  );
}
function updateNavigation() {
  document.querySelectorAll("[data-view]").forEach((b) => {
    const active = b.dataset.view === state.view;
    b.classList.toggle("active", active);
    if (active) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  document.querySelectorAll("[data-category]").forEach((b) => {
    const active =
      b.dataset.category === $("category").value &&
      $("type").value === "all" &&
      $("year").value === "all";
    b.classList.toggle("selected", active);
    b.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-type]").forEach((b) => {
    const active = b.dataset.type === $("type").value;
    b.classList.toggle("selected", active);
    b.setAttribute("aria-pressed", String(active));
  });
  const archive = $("year").value === "all" && $("order").value === "old";
  $("archive").classList.toggle("selected", archive);
  $("archive").setAttribute("aria-pressed", String(archive));
}
function render() {
  const items = getResults();
  $("cards").replaceChildren(...items.map(card));
  $("savedCount").textContent = state.saved.size;
  $("resultsTitle").textContent =
    state.view === "saved" ? "Publicaciones guardadas" : "Publicaciones";
  $("pageTitle").textContent =
    state.view === "saved"
      ? "Tus publicaciones favoritas."
      : "Explora tus universos favoritos.";
  $("status").textContent =
    `${items.length} ${items.length === 1 ? "publicación encontrada" : "publicaciones encontradas"}`;
  $("empty").hidden = items.length !== 0;
  const noSaved = state.view === "saved" && state.saved.size === 0;
  $("emptyTitle").textContent = noSaved
    ? "Todavía no tienes guardados"
    : "No encontramos coincidencias";
  $("emptyText").textContent = noSaved
    ? "Vuelve a Explorar y guarda las publicaciones que te interesen."
    : "Prueba con otra palabra o elimina algunos filtros.";
  $("emptyReset").textContent = noSaved ? "Ir a explorar" : "Limpiar filtros";
  const chips = [];
  if (state.query) chips.push("Búsqueda: " + state.query);
  for (const f of fields.slice(0, 3))
    if ($(f).value !== "all") chips.push($(f).value);
  if ($("order").value !== "new")
    chips.push($("order").selectedOptions[0].textContent);
  $("activeFilters").replaceChildren(
    ...chips.map((x) => el("span", "chip", x)),
  );
  updateNavigation();
}
function resetFilters() {
  state.query = "";
  $("query").value = "";
  fields.forEach((f) => ($(f).value = f === "order" ? "new" : "all"));
}
function showExplore(focus = false) {
  state.detail = null;
  $("detail").replaceChildren();
  $("detailView").hidden = true;
  $("exploreView").hidden = false;
  render();
  if (focus) {
    const origin = [...document.querySelectorAll("[data-open]")].find(
      (b) => b.dataset.open === detailOrigin,
    );
    (origin || $("query")).focus();
  }
}
function switchView(view) {
  state.view = view;
  resetFilters();
  showExplore();
  $("query").focus();
}
function showDetail(id) {
  const p = POSTS.find((x) => x.id === id);
  if (!p) return;
  detailOrigin = id;
  state.detail = id;
  $("exploreView").hidden = true;
  $("detailView").hidden = false;
  const body = el("div", "detail-body");
  const h = el("h1", "", p.title);
  h.tabIndex = -1;
  body.append(
    meta(p),
    h,
    el("p", "lead", p.summary),
    el("h2", "", "Sobre esta publicación"),
    el(
      "p",
      "",
      `Contenido de ejemplo de la comunidad ${p.community}. Esta entrada permite comprobar la navegación, el acceso a información histórica y la conservación de los filtros al regresar al catálogo.`,
    ),
    el(
      "p",
      "note",
      "Este contenido fue creado para una práctica académica; no es una publicación real de Fandom.",
    ),
    saveButton(p),
  );
  $("detail").replaceChildren(cover(p), body);
  h.focus();
  window.scrollTo(0, 0);
}
function setMenu(open) {
  $("menu").hidden = !open;
  $("more").setAttribute("aria-expanded", String(open));
}
function openHelp() {
  helpOrigin = document.activeElement;
  setMenu(false);
  $("helpDialog").showModal();
  $("closeHelp").focus();
}
function applyTheme() {
  document.body.classList.toggle("dark", state.dark);
  $("themeToggle").textContent = state.dark
    ? "Cambiar a tema claro"
    : "Cambiar a tema oscuro";
  $("themeToggle").setAttribute("aria-pressed", String(state.dark));
}

$("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.query = $("query").value.trim();
  render();
});
$("query").addEventListener("input", () => {
  if (!$("query").value && state.query) {
    state.query = "";
    render();
  }
});
fields.forEach((f) => $(f).addEventListener("change", render));

$("reset").addEventListener("click", () => {
  resetFilters();
  render();
  $("query").focus();
});
$("emptyReset").addEventListener("click", () => {
  if (state.view === "saved" && !state.saved.size) switchView("all");
  else {
    resetFilters();
    render();
    $("query").focus();
  }
});
$("home").addEventListener("click", (e) => {
  e.preventDefault();
  switchView("all");
});
document
  .querySelectorAll("[data-view]")
  .forEach((b) =>
    b.addEventListener("click", () => switchView(b.dataset.view)),
  );
document.querySelectorAll("[data-category]").forEach((b) =>
  b.addEventListener("click", () => {
    state.view = "all";
    resetFilters();
    $("category").value = b.dataset.category;
    showExplore();
  }),
);
document.querySelectorAll("[data-type]").forEach((b) =>
  b.addEventListener("click", () => {
    state.view = "all";
    resetFilters();
    $("type").value = b.dataset.type;
    showExplore();
  }),
);
$("archive").addEventListener("click", () => {
  state.view = "all";
  resetFilters();
  $("order").value = "old";
  showExplore();
});
$("back").addEventListener("click", () => showExplore(true));
$("more").addEventListener("click", () => setMenu($("menu").hidden));
document.addEventListener("click", (e) => {
  if (!e.target.closest(".menu-wrap")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("menu").hidden) {
    setMenu(false);
    $("more").focus();
  }
  if (
    e.key === "/" &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !$("helpDialog").open &&
    !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)
  ) {
    e.preventDefault();
    if (state.detail) showExplore();
    $("query").focus();
  }
});
$("menuHelp").addEventListener("click", openHelp);
$("sideHelp").addEventListener("click", openHelp);
$("closeHelp").addEventListener("click", () => $("helpDialog").close());
$("doneHelp").addEventListener("click", () => $("helpDialog").close());
$("helpDialog").addEventListener("close", () => {
  if (helpOrigin && helpOrigin.getClientRects().length) helpOrigin.focus();
  else $("more").focus();
});
$("themeToggle").addEventListener("click", () => {
  state.dark = !state.dark;
  store("fandom.dark", state.dark);
  applyTheme();
  setMenu(false);
  $("more").focus();
});
$("menuReset").addEventListener("click", () => {
  setMenu(false);
  resetFilters();
  showExplore();
  $("query").focus();
});
$("resultsTitle").tabIndex = -1;
$("suggestions").replaceChildren(
  ...[
    "Resident Evil",
    "Saint Seiya",
    "Halo",
    "One Piece",
    "Star Wars",
    "Arcane",
    "Zelda",
    "Avatar",
  ].map((s) => {
    const o = document.createElement("option");
    o.value = s;
    return o;
  }),
);
applyTheme();
render();
