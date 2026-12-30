const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
P.forEach((p, i) => { p.id = i; p.key = plain([p.n, p.a, p.d, p.e || "", ...p.h, CATS[p.cat].n].join(" ")); p.h = p.h.map(x => x.replace(/(\d) h(?: (?=\d))?/g, m => m.replace(/ /g, "\u00a0"))); });
const S = { day: null, cats: new Set(), q: "", sel: null };
const small = matchMedia("(max-width:820px)");
const calm = matchMedia("(prefers-reduced-motion:reduce)");
const state = v => v === F || v === "terminé" || v === N || /^pas de /.test(v) ? "no" : v === Q || v === "fermeture probable" ? "maybe" : "";
const colors = c => `--c:${c.c}${c.dark ? ";--fg:#2b2100" : ""}`;
const icon = c => `<span class="ico" style="${colors(c)}"><i class="ph-fill ph-${c.i}" aria-hidden="true"></i></span>`;
const visible = () => P.filter(p => (!S.cats.size || S.cats.has(p.cat)) && (!S.q || p.key.includes(S.q)));
const isOff = p => S.day !== null && state(p.h[S.day]) === "no";

/* Panneau */
function drawDays() {
  $("#days").innerHTML = `<button type="button" data-d="" aria-pressed="${S.day === null}" aria-label="Tout le séjour"><b>Tout</b></button>` +
    DAYS.map(([n, d], i) => `<button type="button" data-d="${i}" aria-pressed="${S.day === i}" aria-label="${n} ${d} janvier">${n}<b>${d}</b></button>`).join("");
}
function drawChips() {
  $("#chips").innerHTML = (S.cats.size ? `<button type="button" class="reset" data-c="">Tout afficher</button>` : "") +
    Object.entries(CATS).map(([k, c]) => `<button type="button" data-c="${k}" aria-pressed="${S.cats.has(k)}">${icon(c)}${c.n}</button>`).join("");
}
function drawList() {
  const v = visible();
  const dayName = S.day === null ? "" : `${["samedi", "dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"][S.day]} ${DAYS[S.day][1]} janvier`;
  const closed = v.filter(isOff).length;
  $("#status").textContent = `${v.length} lieu${v.length > 1 ? "x" : ""}` + (dayName ? `, dont ${closed} fermé${closed > 1 ? "s" : ""} ou sans rendez-vous le ${dayName} (en gris sur la carte)` : ". Choisissez un jour pour voir ce qui est ouvert.");
  $("#list").innerHTML = v.length ? Object.entries(CATS).map(([k, c]) => {
    const r = v.filter(p => p.cat === k);
    return r.length ? `<section><h2>${icon(c)}${c.n}</h2>${r.map(p => {
      const t = S.day === null ? (p.p || "") : p.h[S.day];
      return `<button type="button" class="row${isOff(p) ? " off" : ""}${S.sel === p.id ? " on" : ""}" data-p="${p.id}"><span>${esc(p.n)}</span><small class="${S.day === null ? "" : state(t)}">${esc(t)}</small></button>`;
    }).join("")}</section>` : "";
  }).join("") : `<p class="empty">Aucun lieu ne correspond. Essayez un autre mot ou affichez tous les types.</p>`;
}

/* Cartouche */
function hoursTable(p) {
  if (p.h.every(x => x === p.h[0])) return `<table class="hours"><tr><th scope="row">Du 2 au 9 janvier</th><td class="${state(p.h[0])}">${esc(p.h[0])}</td></tr></table>`;
  const groups = [];
  p.h.forEach((x, i) => { const g = groups.at(-1); if (g && g.x === x) g.b = i; else groups.push({ x, a: i, b: i }); });
  return `<table class="hours">${groups.map(g => `<tr class="${S.day !== null && S.day >= g.a && S.day <= g.b ? "sel" : ""}"><th scope="row">${DAYS[g.a].join(" ")}${g.b > g.a ? ` au ${DAYS[g.b].join(" ")}` : ""}</th><td class="${state(g.x)}">${esc(g.x)}</td></tr>`).join("")}</table>`;
}
function showCard(p) {
  const c = CATS[p.cat], el = $("#card");
  const link = p.u || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.n.replace(/, .*/, "") + " " + p.a.replace(/,.*/, "") + " Málaga")}`;
  const euro = p.p ? `<p class="price" aria-label="Prix : ${p.p.length} sur 3">${p.p}<span aria-hidden="true">${"€".repeat(3 - p.p.length)}</span></p>` : p.t ? `<p class="price">${esc(p.t)}</p>` : "";
  const holiday = c.food && !p.h.every(x => state(x)) ? "Horaires habituels : confirmez pour le 5 au soir et le 6, jour férié." : "";
  el.innerHTML = `<div class="kind">${icon(c)}${c.n}</div>
    <button type="button" class="close" aria-label="Fermer"><span aria-hidden="true">×</span></button>
    <h2 id="cardTitle"><a href="${esc(link)}" target="_blank" rel="noopener">${esc(p.n)}</a></h2>
    <p class="addr">${esc(p.a)}</p>${euro}
    <p class="desc">${esc(p.d)}</p>${p.e ? `\n    <p class="desc"><b>Expositions du moment :</b> ${esc(p.e)}</p>` : ""}
    <h3><i class="ph-fill ph-clock" aria-hidden="true"></i>Horaires</h3>${hoursTable(p)}
    ${[p.note, holiday].filter(Boolean).map(n => `<p class="note">${esc(n)}</p>`).join("")}
    ${p.f ? `<div class="fact"><b><i class="ph-fill ph-lightbulb" aria-hidden="true"></i>Le saviez-vous ?</b>${esc(p.f)}</div>` : ""}
    <a class="go" href="https://www.google.com/maps/dir/?api=1&destination=${p.ll.join(",")}" target="_blank" rel="noopener"><i class="ph-fill ph-navigation-arrow" aria-hidden="true"></i>Itinéraire</a>`;
  el.hidden = false; el.scrollTop = 0; placeCard();
}
function placeCard() {
  const el = $("#card");
  if (el.hidden || small.matches || !map) return;
  const p = P[S.sel], pt = map.project([p.ll[1], p.ll[0]]), b = $("#map");
  const W = b.clientWidth, H = b.clientHeight, w = el.offsetWidth, ht = el.offsetHeight;
  let x = pt.x + 28; if (x + w > W - 16) x = pt.x - w - 28;
  el.style.left = Math.max(16, Math.min(x, W - w - 16)) + "px";
  el.style.top = Math.max(16, Math.min(pt.y - ht / 2, H - ht - 16)) + "px";
}
let opener = null;
function select(id, move) {
  S.sel = id; const p = P[id];
  if (small.matches) setListing(false);
  showCard(p); drawList();
  if (map) {
    const z = move ? Math.max(map.getZoom(), p.cat === "excursion" ? 11 : 16.5) : map.getZoom();
    const o = { center: [p.ll[1], p.ll[0]], zoom: z, offset: small.matches ? [0, -$("#map").clientHeight * .28] : [0, 0], duration: calm.matches ? 0 : 700 };
    if (move || small.matches) map.easeTo(o);
    drawPins();
  }
}
function closeCard() {
  if ($("#card").hidden) return;
  $("#card").hidden = true; S.sel = null; drawList(); drawPins();
  if (opener && opener.isConnected) opener.focus({ preventScroll: true });
}

/* Carte */
let map = null; const shown = new Map();
const VIEWS = { centre: [[-4.4272, 36.7135], [-4.4085, 36.7272]], plages: [[-4.412, 36.711], [-4.346, 36.731]], ville: [[-4.5, 36.65], [-4.345, 36.768]], excursions: [[-5.25, 36.68], [-3.5, 37.25]] };
function view(k, d = calm.matches ? 0 : 800) { map.fitBounds(VIEWS[k], { padding: small.matches ? { top: 64, bottom: 20, left: 14, right: 14 } : 40, duration: d }); }
try {
  map = new maplibregl.Map({ container: "map", style: "https://tiles.openfreemap.org/styles/positron", center: [-4.4185, 36.7203], zoom: 15, maxZoom: 19, minZoom: 7, attributionControl: { compact: false }, dragRotate: false, pitchWithRotate: false });
  map.touchZoomRotate.disableRotation();
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
  map.addControl(new maplibregl.GeolocateControl({ trackUserLocation: true, positionOptions: { enableHighAccuracy: true } }), "top-right");
  view("centre", 0);
  const slow = setTimeout(() => { $("#mapfail").hidden = false; }, 15000);
  map.once("load", () => { clearTimeout(slow); $("#mapfail").hidden = true; });
  map.on("style.load", () => map.getStyle().layers.forEach(l => { if (l.type === "symbol" && l["source-layer"] === "water_name") map.setLayoutProperty(l.id, "visibility", "none"); }));
  map.on("move", placeCard);
  map.on("moveend", drawPins);
  map.on("click", closeCard);
  map.on("resize", () => { placeCard(); drawPins(); });
} catch (e) { map = null; $("#mapfail").hidden = false; }

function drawPins() {
  if (!map) return;
  const R = map.getZoom() >= 17.5 ? 0 : 27, groups = [];
  visible().slice().sort((a, b) => (b.id === S.sel) - (a.id === S.sel) || a.id - b.id).forEach(p => {
    const pt = map.project([p.ll[1], p.ll[0]]);
    const g = groups.find(g => g.items[0].id !== S.sel && Math.hypot(g.x - pt.x, g.y - pt.y) < R);
    if (g) g.items.push(p); else groups.push({ x: pt.x, y: pt.y, items: [p] });
  });
  const keep = new Set();
  groups.forEach(g => {
    const solo = g.items.length === 1, p = g.items[0];
    const key = solo ? `p${p.id}` : `g${S.day}:${g.items.map(i => i.id).join("-")}`;
    keep.add(key);
    let m = shown.get(key);
    if (!m) {
      const el = document.createElement("button"); el.type = "button";
      let ll = [p.ll[1], p.ll[0]];
      if (solo) {
        el.style.cssText = colors(CATS[p.cat]); el.title = p.n; el.setAttribute("aria-label", p.n);
        el.innerHTML = `<i class="ph-fill ph-${CATS[p.cat].i}" aria-hidden="true"></i>`;
        el.addEventListener("click", e => { e.stopPropagation(); opener = el; select(p.id, false); });
      } else {
        const n = g.items.length, cols = g.items.map(i => isOff(i) ? "#b9bebc" : CATS[i.cat].c).sort();
        el.style.setProperty("--ring", `conic-gradient(${cols.map((c, i) => `${c} ${i / n * 360}deg ${(i + 1) / n * 360}deg`).join(",")})`);
        el.innerHTML = `<span>${n}</span>`; el.title = g.items.map(i => i.n).join("\n"); el.setAttribute("aria-label", `${n} lieux regroupés, zoomer : ${g.items.map(i => i.n).join(", ")}`);
        ll = [g.items.reduce((s, i) => s + i.ll[1], 0) / n, g.items.reduce((s, i) => s + i.ll[0], 0) / n];
        el.addEventListener("click", e => {
          e.stopPropagation(); closeCard();
          const b = new maplibregl.LngLatBounds(); g.items.forEach(i => b.extend([i.ll[1], i.ll[0]]));
          const cam = map.cameraForBounds(b, { padding: 90, maxZoom: 18 });
          map.easeTo({ center: cam ? cam.center : ll, zoom: Math.min(18, Math.max(cam ? cam.zoom : 0, map.getZoom() + 1.2)), duration: calm.matches ? 0 : 600 });
        });
      }
      m = new maplibregl.Marker({ element: el }).setLngLat(ll).addTo(map); shown.set(key, m);
    }
    const c = m.getElement().classList;
    c.toggle("pin", solo); c.toggle("group", !solo);
    if (solo) { c.toggle("off", isOff(p)); c.toggle("on", S.sel === p.id); }
  });
  shown.forEach((m, k) => { if (!keep.has(k)) { m.remove(); shown.delete(k); } });
}

/* Interactions */
function setListing(on) {
  document.body.classList.toggle("listing", on);
  $("#toggle").setAttribute("aria-expanded", on);
  $("#toggle").innerHTML = `<i class="ph-fill ph-${on ? "map-trifold" : "list-bullets"}" aria-hidden="true"></i><span>${on ? "Carte" : "Liste"}</span>`;
  if (map) map.resize();
}
$("#toggle").addEventListener("click", () => setListing(!document.body.classList.contains("listing")));
$("#days").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  S.day = b.dataset.d === "" ? null : +b.dataset.d;
  drawDays(); drawList(); drawPins(); if (S.sel !== null) showCard(P[S.sel]);
  $(`#days [data-d="${b.dataset.d}"]`).focus({ preventScroll: true });
});
function dropHidden() { if (S.sel !== null && !visible().includes(P[S.sel])) { opener = null; closeCard(); } }
function frame() {
  const v = visible(); if (!map || !S.cats.size || !v.length) return;
  const b = new maplibregl.LngLatBounds(); v.forEach(p => b.extend([p.ll[1], p.ll[0]]));
  map.fitBounds(b, { padding: small.matches ? { top: 76, bottom: 40, left: 30, right: 30 } : 80, maxZoom: 16, duration: calm.matches ? 0 : 800 });
}
$("#chips").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const k = b.dataset.c, left = $("#chips").scrollLeft;
  if (!k) S.cats.clear(); else S.cats.has(k) ? S.cats.delete(k) : S.cats.add(k);
  drawChips(); $("#chips").scrollLeft = left; drawList(); dropHidden(); drawPins();
  if (S.cats.size) frame(); else if (map) view("centre");
  const f = $(`#chips [data-c="${k}"]`); if (f) f.focus({ preventScroll: true });
});
$("#q").addEventListener("input", e => { S.q = plain(e.target.value.trim()); drawList(); dropHidden(); drawPins(); });
$("#list").addEventListener("click", e => { const b = e.target.closest(".row"); if (b) { opener = null; select(+b.dataset.p, true); const c = $("#card .close"); if (c) c.focus({ preventScroll: true }); } });
$("#card").addEventListener("click", e => { if (e.target.closest(".close")) closeCard(); });
document.querySelector(".views").addEventListener("click", e => { const b = e.target.closest("button"); if (b && map) { closeCard(); view(b.dataset.v); } });
addEventListener("keydown", e => { if (e.key === "Escape") closeCard(); });
drawDays(); drawChips(); drawList(); drawPins();
