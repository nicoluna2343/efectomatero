/* ============================================================
   EFECTO MATERO — configuración (editá esta sección)
   ============================================================ */

// Tu WhatsApp: código de país + número, SOLO dígitos, sin "+" ni espacios.
// Ejemplo Argentina: "5491122334455". Reemplazá el valor de abajo.
const WHATSAPP_NUMBER = "3856274054";

const STORE_NAME = "EFECTO MATERO";
const CURRENCY = "$";          // símbolo de moneda
const LOCALE = "es-AR";        // formato de miles
const ADMIN_PASSWORD = "matero2026"; // clave del panel Admin: cambiala

// Textos, colores y logo (se editan desde el panel Admin)
// ==SETTINGS-START==
const SETTINGS = {
  "title": "EFECTO MATERO",
  "subtitle": "Mates, termos, bombillas y accesorios para convertir cada ronda en un ritual. Elegí, armá tu pedido y confirmalo por WhatsApp.",
  "footer": "Los pedidos se confirman por WhatsApp. Coordinamos pago y entrega con vos.",
  "green": "#26231f",
  "gold": "#b8976a",
  "bg": "#fffdf9",
  "logo": "",
  "logoHeader": 36,
  "logoHero": 96,
  "navCats": ["Mates", "Termos", "Bombillas", "Combos"],
  "instagram": "",
  "promoOn": true,
  "promos": [
    "ENVÍOS GRATIS EN SGO CAPITAL Y BANDA (SECTORES SELECCIONADOS)",
    "CON TU COMPRA DE 2 PRODUCTOS TENÉS UN 5% DE DESCUENTO"
  ],
  "tagline": "EL RITUAL DE CADA RONDA",
  "heroBg": "",
  "heroDim": 55
};
// ==SETTINGS-END==

// Productos de ejemplo. Editá, agregá o borrá libremente.
// img: ruta a tu foto (ej: "img/mate-imperial.jpg"). Si no existe, se muestra una imagen de reemplazo.
// cat debe ser una de: Mates, Termos, Bombillas, Combos, Accesorios
// featured: true => aparece en "Productos destacados"
// ==PRODUCTS-START==
const PRODUCTS = [
  { id: 1,  name: "Mate Imperial de calabaza", cat: "Mates", price: 18500, featured: true,  img: "img/mate-imperial.jpg", desc: "Calabaza seleccionada con virola de alpaca y base de cuero." },
  { id: 2,  name: "Mate de madera algarrobo",  cat: "Mates", price: 12900, featured: false, img: "img/mate-algarrobo.jpg", desc: "Tallado a mano, curado y listo para usar." },
  { id: 3,  name: "Mate de cerámica verde",    cat: "Mates", price: 9800,  featured: false, img: "img/mate-ceramica.jpg", desc: "Esmalte verde oscuro, interior liso y fácil de limpiar." },
  { id: 4,  name: "Termo acero 1 L",           cat: "Termos", price: 32000, featured: true,  img: "img/termo-1l.jpg", desc: "Doble pared, mantiene el agua caliente hasta 24 horas." },
  { id: 5,  name: "Termo con pico cebador",    cat: "Termos", price: 38500, featured: true,  img: "img/termo-pico.jpg", desc: "Pico cebador de precisión y tapa antiderrame." },
  { id: 6,  name: "Termo mini 500 ml",         cat: "Termos", price: 22000, featured: false, img: "img/termo-mini.jpg", desc: "Compacto, ideal para llevar en la mochila." },
  { id: 7,  name: "Bombilla pico de loro",     cat: "Bombillas", price: 6900, featured: false, img: "img/bombilla-loro.jpg", desc: "Acero inoxidable con filtro desmontable." },
  { id: 8,  name: "Bombilla bañada en oro",    cat: "Bombillas", price: 14500, featured: true, img: "img/bombilla-oro.jpg", desc: "Acabado dorado de diseño elegante. Resistente al uso diario." },
  { id: 9,  name: "Bombilla resorte",          cat: "Bombillas", price: 4800, featured: false, img: "img/bombilla-resorte.jpg", desc: "Flexible, fácil de limpiar. Ideal para yerba fina." },
  { id: 10, name: "Combo Matero Clásico",      cat: "Combos", price: 49900, featured: true, img: "img/combo-clasico.jpg", desc: "Mate de calabaza + bombilla + termo 1 L." },
  { id: 11, name: "Combo Regalo Premium",      cat: "Combos", price: 69900, featured: false, img: "img/combo-premium.jpg", desc: "Mate imperial, bombilla dorada, termo y yerbera en caja de regalo." },
  { id: 12, name: "Yerbera y azucarera",       cat: "Accesorios", price: 11500, featured: false, img: "img/yerbera.jpg", desc: "Set de dos piezas con tapa hermética." },
  { id: 13, name: "Funda matera de cuero",     cat: "Accesorios", price: 27500, featured: false, img: "img/funda.jpg", desc: "Lleva mate, termo y bombilla. Cuero ecológico." },
  { id: 14, name: "Limpiador de bombillas",    cat: "Accesorios", price: 2500,  featured: false, img: "img/limpiador.jpg", desc: "Cepillo de cerdas finas, pack de 3 unidades." }
];
// ==PRODUCTS-END==

// ==CATEGORIES-START==
const CATEGORIES = ["Todos", "Mates", "Termos", "Bombillas", "Combos", "Accesorios"];
// ==CATEGORIES-END==

/* ============================================================
   Lógica de la tienda
   ============================================================ */
const CART_KEY = "efecto-matero-cart-v1";
const NAME_KEY = "efecto-matero-name-v1";
const $ = (s) => document.querySelector(s);
const money = (n) => CURRENCY + Number(n).toLocaleString(LOCALE);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const find = (id) => PRODUCTS.find((p) => p.id === id);

let cart = loadCart();
let category = "Todos";
let query = "";

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY)) || {};
    // descartar productos que ya no existen
    return Object.fromEntries(Object.entries(raw).filter(([id, q]) => find(Number(id)) && q > 0));
  } catch (e) { return {}; }
}
function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* sin almacenamiento */ }
}

// Imagen de reemplazo si falta la foto
function placeholder(name) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='#efe6d2'/><circle cx='200' cy='200' r='120' fill='none' stroke='#b8976a' stroke-width='3'/><path d='M130 180h140c0 56-28 98-70 98s-70-42-70-98z' fill='#26231f'/><path d='M225 170l50-80' stroke='#b8976a' stroke-width='10' stroke-linecap='round'/></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg).replace(/'/g, "%27");
}
function imgTag(p, cls = "") {
  return `<img class="${cls}" src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='${placeholder(p.name)}'">`;
}

/* ---------- Catálogo ---------- */
function cardHTML(p) {
  return `<article class="card" data-id="${p.id}">
    <div class="card-img">${imgTag(p)}${p.freeShip || p.featured ? `<div class="badges">${p.freeShip ? '<span class="tag free">ENVÍO GRATIS</span>' : ""}${p.featured ? '<span class="tag">Destacado</span>' : ""}</div>` : ""}</div>
    <div class="card-body">
      <h3><button type="button" class="card-open">${esc(p.name)}</button></h3>
      <p>${esc(p.desc)}</p>
      <div class="price">${money(p.price)}</div>
      <button class="add" data-add="${p.id}">Agregar al carrito</button>
    </div>
  </article>`;
}

function renderChips() {
  $("#chips").innerHTML = CATEGORIES.map((c) =>
    `<button class="chip" role="tab" aria-selected="${c === category}" data-cat="${c}">${c}</button>`).join("");
}

function renderCatalog() {
  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter((p) =>
    (category === "Todos" || p.cat === category) &&
    (!q || (p.name + " " + p.desc + " " + p.cat).toLowerCase().includes(q)));
  $("#grid").innerHTML = list.map(cardHTML).join("");
  $("#empty").hidden = list.length > 0;
  $("#resultCount").textContent = list.length + (list.length === 1 ? " producto" : " productos");
}

/* ---------- Carrito ---------- */
function totals() {
  let count = 0, total = 0;
  for (const [id, q] of Object.entries(cart)) { const p = find(Number(id)); if (p) { count += q; total += q * p.price; } }
  return { count, total };
}

function renderCart() {
  const ids = Object.keys(cart);
  $("#cartItems").innerHTML = ids.length ? ids.map((id, i) => {
    const p = find(Number(id)), q = cart[id];
    return `<div class="item" style="--i:${i}">
      ${imgTag(p)}
      <div>
        <div class="item-name">${esc(p.name)}</div>
        <div class="item-price">${money(p.price)} c/u</div>
        <div class="qty">
          <button data-dec="${p.id}" aria-label="Disminuir cantidad">−</button>
          <span aria-live="polite">${q}</span>
          <button data-inc="${p.id}" aria-label="Aumentar cantidad">+</button>
        </div>
      </div>
      <div class="item-side">
        <div class="item-sub">${money(q * p.price)}</div>
        <button class="del" data-del="${p.id}">Eliminar</button>
      </div>
    </div>`;
  }).join("") : `<p class="cart-empty">Tu carrito está vacío. Agregá productos del catálogo para armar tu pedido.</p>`;

  const { count, total } = totals();
  $("#cartTotal").textContent = money(total);
  const badge = $("#cartCount");
  badge.textContent = count;
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
}

function change(id, delta) {
  const q = (cart[id] || 0) + delta;
  if (q <= 0) delete cart[id]; else cart[id] = q;
  saveCart(); renderCart();
}
function remove(id) { delete cart[id]; saveCart(); renderCart(); }

function openCart() {
  $("#drawer").classList.add("open", "opening");
  setTimeout(() => $("#drawer").classList.remove("opening"), 1000);
  $("#drawer").setAttribute("aria-hidden", "false");
  $("#overlay").hidden = false;
  requestAnimationFrame(() => $("#overlay").classList.add("show"));
}
function closeCart() {
  $("#drawer").classList.remove("open");
  $("#drawer").setAttribute("aria-hidden", "true");
  $("#overlay").classList.remove("show");
  setTimeout(() => { if (!$("#drawer").classList.contains("open")) $("#overlay").hidden = true; }, 400);
}

/* ---------- WhatsApp ---------- */
function waBase() { return "https://wa.me/" + WHATSAPP_NUMBER.replace(/\D/g, ""); }
function numberIsSet() { return WHATSAPP_NUMBER.replace(/\D/g, "").length >= 8; }

function buildMessage(name, ship) {
  const lines = [`Hola ${STORE_NAME}! Soy ${name}. Quiero hacer este pedido:`, ""];
  Object.keys(cart).forEach((id, i) => {
    const p = find(Number(id)), q = cart[id];
    lines.push(`${i + 1}) ${p.name}`);
    lines.push(`   Cantidad: ${q} x ${money(p.price)} = Subtotal ${money(q * p.price)}`);
  });
  lines.push("");
  if (ship.mode === "envio") lines.push("ENTREGA: Con envío (costo a coordinar)", `Zona: ${ship.zone}`, `Dirección: ${ship.addr}`);
  else lines.push("ENTREGA: Retiro");
  lines.push(`PAGO: ${ship.pay}`);
  lines.push("", `TOTAL DEL PEDIDO: ${money(totals().total)}`, "", "Quedo atento/a para coordinar pago y entrega. ¡Gracias!");
  return lines.join("\n");
}

function checkout() {
  const err = $("#formError"), name = $("#customerName").value.trim(), ship = shipState();
  err.hidden = true;
  if (!Object.keys(cart).length) { err.textContent = "Tu carrito está vacío. Agregá al menos un producto."; err.hidden = false; return; }
  if (!name) { err.textContent = "Ingresá tu nombre para finalizar el pedido."; err.hidden = false; $("#customerName").focus(); return; }
  if (ship.mode === "envio" && !ship.addr) { err.textContent = "Ingresá la dirección de entrega."; err.hidden = false; $("#shipAddr").focus(); return; }
  if (!numberIsSet()) { err.textContent = "Falta configurar el número de WhatsApp de la tienda en app.js."; err.hidden = false; return; }
  const url = waBase() + "?text=" + encodeURIComponent(buildMessage(name, ship));
  window.open(url, "_blank", "noopener");
}

/* ---------- Eventos ---------- */
document.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card && !e.target.closest(".add")) { openDetail(Number(card.dataset.id)); return; }
  const t = e.target.closest("button, a");
  if (!t) return;
  if (t.dataset.add) {
    change(Number(t.dataset.add), 1);
    t.classList.add("ok"); t.textContent = "¡Agregado!";
    setTimeout(() => { t.classList.remove("ok"); t.textContent = "Agregar al carrito"; }, 900);
  }
  else if (t.dataset.inc) change(Number(t.dataset.inc), 1);
  else if (t.dataset.dec) change(Number(t.dataset.dec), -1);
  else if (t.dataset.del) remove(Number(t.dataset.del));
  else if (t.dataset.cat) { category = t.dataset.cat; renderChips(); renderNav(); renderCatalog(); }
  else if (t.dataset.navcat) {
    e.preventDefault();
    category = t.dataset.navcat; query = ""; $("#search").value = "";
    renderChips(); renderNav(); renderCatalog();
    $("#catalogo").scrollIntoView({ behavior: "smooth" });
  }
});
$("#openCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });
$("#clearCart").addEventListener("click", () => { cart = {}; saveCart(); renderCart(); });
$("#checkout").addEventListener("click", checkout);
$("#search").addEventListener("input", (e) => {
  query = e.target.value; renderCatalog();
  if (query.trim()) $("#catalogo").scrollIntoView({ behavior: "smooth" });
});
$("#customerName").addEventListener("input", (e) => { try { localStorage.setItem(NAME_KEY, e.target.value); } catch (x) {} });

/* ---------- Inicio ---------- */
$("#featuredGrid").innerHTML = PRODUCTS.filter((p) => p.featured).map(cardHTML).join("");
try { $("#customerName").value = localStorage.getItem(NAME_KEY) || ""; } catch (e) {}
$("#waFloat").href = waBase() + "?text=" + encodeURIComponent(`Hola ${STORE_NAME}! Quisiera hacer una consulta.`);
renderChips();
renderCatalog();
renderCart();

/* ============================================================
   Panel de administrador (oculto)
   Los cambios se guardan como borrador SOLO en este navegador.
   Para publicarlos: "Descargar app.js" y subirlo a GitHub.
   ============================================================ */
const DRAFT_KEY = "efecto-matero-admin-draft-v1";
let draft = (() => { try { return JSON.parse(localStorage.getItem(DRAFT_KEY)) || {}; } catch (e) { return {}; } })();
const dlg = document.createElement("dialog");
dlg.className = "admin";
document.body.appendChild(dlg);
const realCats = () => CATEGORIES.filter((c) => c !== "Todos");

function applyDraft() {
  if (Array.isArray(draft.products)) PRODUCTS.splice(0, PRODUCTS.length, ...draft.products);
  else PRODUCTS.forEach((p) => Object.assign(p, draft[p.id] || {})); // borrador de versiones anteriores
  if (Array.isArray(draft.categories) && draft.categories.length) CATEGORIES.splice(0, CATEGORIES.length, ...draft.categories);
  if (draft.settings) {
    const d = { ...draft.settings };
    // Borradores con la paleta anterior (verde/dorado): se ignoran para usar la paleta nueva
    const OLD = { green: "#12301f", gold: "#c9a24d", bg: "#fffdf8" };
    Object.keys(OLD).forEach((k) => { if (String(d[k]).toLowerCase() === OLD[k]) delete d[k]; });
    Object.assign(SETTINGS, d);
  }
}
function refreshAll() {
  Object.keys(cart).forEach((id) => { if (!find(Number(id))) delete cart[id]; });
  saveCart();
  if (!CATEGORIES.includes(category)) category = "Todos";
  const feat = PRODUCTS.filter((p) => p.featured);
  $("#featuredGrid").innerHTML = feat.map(cardHTML).join("");
  $("#destacados").hidden = !feat.length;
  renderChips(); renderNav(); renderCatalog(); renderCart();
}
function msg(t) { const m = $("#aMsg"); if (m) m.textContent = t; }

let timer;
function commit() {
  clearTimeout(timer);
  renderNav();
  draft = { products: PRODUCTS.map((p) => ({ ...p })), categories: [...CATEGORIES], settings: { ...SETTINGS } };
  try { localStorage.setItem(DRAFT_KEY, JSON.stringify(draft)); }
  catch (e) { msg("No hay espacio para el borrador del navegador. Descargá app.js ahora."); }
  refreshAll();
}
function setField(id, f, v, now) { find(id)[f] = v; if (now) commit(); else { clearTimeout(timer); timer = setTimeout(commit, 400); } }

// Redimensiona (máx. 700 px) y comprime a JPEG para que app.js no pese de más
function compress(file, max = 700, q = 0.72, alpha = false) {
  return new Promise((ok, fail) => {
    const r = new FileReader();
    r.onerror = fail;
    r.onload = () => {
      const im = new Image();
      im.onerror = fail;
      im.onload = () => {
        const k = Math.min(1, max / Math.max(im.width, im.height));
        const c = document.createElement("canvas");
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        const x = c.getContext("2d");
        if (!alpha) { x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); }
        x.drawImage(im, 0, 0, c.width, c.height);
        ok(c.toDataURL(alpha ? "image/webp" : "image/jpeg", q));
      };
      im.src = r.result;
    };
    r.readAsDataURL(file);
  });
}

const COLOR_DEFAULTS = { green: "#26231f", gold: "#b8976a", bg: "#fffdf9" };

// Mezcla dos colores hex (a = proporción del segundo)
function mix(h, t, a) {
  const n = (x, i) => parseInt(x.slice(i, i + 2), 16);
  return "#" + [1, 3, 5].map((i) => Math.round(n(h, i) * (1 - a) + n(t, i) * a).toString(16).padStart(2, "0")).join("");
}

// Aplica textos, colores y logo a la página
function applyLook() {
  const st = document.documentElement.style, S = SETTINGS;
  const setv = (k, names, vals) => S[k].toLowerCase() === COLOR_DEFAULTS[k]
    ? names.forEach((n) => st.removeProperty(n))
    : names.forEach((n, i) => st.setProperty(n, vals[i]));
  setv("green", ["--green", "--green-2"], [S.green, mix(S.green, "#ffffff", 0.12)]);
  setv("gold", ["--gold", "--gold-d"], [S.gold, mix(S.gold, "#000000", 0.18)]);
  setv("bg", ["--bg", "--beige", "--beige-2"], [S.bg, mix(S.bg, "#d8c9a0", 0.5), mix(S.bg, "#d8c9a0", 0.75)]);
  st.setProperty("--logo-h", (S.logoHeader || 36) + "px");
  st.setProperty("--logo-hero", (S.logoHero || 96) + "px");
  renderPromo();
  const hero = $(".hero"), bg = heroBgUrl(S.heroBg);
  hero.classList.toggle("has-img", !!bg);
  if (bg) hero.style.setProperty("--hero-img", `url("${bg}")`); else hero.style.removeProperty("--hero-img");
  hero.style.setProperty("--hero-dim", String((S.heroDim == null ? 55 : S.heroDim) / 100));
  const tg = $("#heroTag");
  if (tg) { tg.textContent = S.tagline || ""; tg.hidden = !S.tagline; }
  const ig = $("#igBtn");
  if (ig) { const u = instagramUrl(S.instagram); ig.hidden = !u; if (u) ig.href = u; }
  $(".hero h1").textContent = S.title;
  $(".brand span").textContent = S.title;
  $(".lead").textContent = S.subtitle;
  $(".foot p").textContent = S.footer;
  [".brand .logo", ".hero-logo"].forEach((sel) => {
    const svg = $(sel);
    let im = svg.nextElementSibling;
    if (!im || !im.classList.contains("custom-logo")) { im = document.createElement("img"); im.className = "custom-logo"; im.alt = ""; svg.after(im); }
    im.hidden = !S.logo;
    if (S.logo) im.src = S.logo;
    svg.style.display = S.logo ? "none" : "";
  });
}
// Accesos directos del encabezado: solo categorías que existen (sin "Todos")
function renderNav() {
  const nav = $("#topNav");
  SETTINGS.navCats = (SETTINGS.navCats || []).filter((c) => c !== "Todos" && CATEGORIES.includes(c));
  if (!nav) return;
  nav.innerHTML = SETTINGS.navCats.map((c) => `<a href="#catalogo" data-navcat="${esc(c)}"${c === category ? ' aria-current="true"' : ""}>${esc(c)}</a>`).join("");
}
// Acepta @usuario, usuario o un enlace de instagram.com; devuelve "" si no es válido
function instagramUrl(v) {
  v = (v || "").trim();
  if (!v) return "";
  if (/instagram\.com|instagr\.am/i.test(v)) {
    try {
      const u = new URL(/^https?:\/\//i.test(v) ? v : "https://" + v);
      if (/(^|\.)instagram\.com$/i.test(u.hostname) || u.hostname === "instagr.am") return u.href;
    } catch (e) {}
    return "";
  }
  const user = v.replace(/^@/, "");
  return /^[\w.]{1,30}$/.test(user) ? "https://www.instagram.com/" + user + "/" : "";
}
// Barra de avisos: alterna los mensajes con un fundido suave
let promoIdx = 0, promoTimer = null, promoPaused = false;
const promoList = () => (SETTINGS.promoOn === false ? [] : (SETTINGS.promos || [])).filter(Boolean);
function showPromo(i) {
  const list = promoList(), txt = $("#promoText");
  if (!list.length || !txt) return;
  promoIdx = i % list.length;
  txt.classList.add("out");
  setTimeout(() => { txt.textContent = list[promoIdx] || ""; txt.classList.remove("out"); }, 240);
}
function renderPromo() {
  const bar = $("#promo"), txt = $("#promoText");
  if (!bar || !txt) return;
  const list = promoList();
  clearInterval(promoTimer);
  bar.hidden = !list.length;
  if (!list.length) return;
  promoIdx = promoIdx % list.length;
  txt.textContent = list[promoIdx];
  bar.style.cursor = list.length > 1 ? "pointer" : "";
  if (list.length > 1) promoTimer = setInterval(() => { if (!promoPaused) showPromo(promoIdx + 1); }, 5500);
}
// Imagen de fondo de la portada: data:image, URL https o ruta relativa (ej: img/portada.jpg)
function heroBgUrl(v) {
  v = (v || "").trim();
  if (!v) return "";
  if (!(/^data:image\//i.test(v) || /^https?:\/\//i.test(v) || /^[\w.\/-]+$/.test(v))) return "";
  return v.replace(/["'()\\\s]/g, "");
}
function setSetting(k, v) { SETTINGS[k] = v; applyLook(); clearTimeout(timer); timer = setTimeout(commit, 400); }

function lookHTML() {
  const rng = (k, label, min, max) => `<label class="a-range"><span>${label}: <b>${SETTINGS[k]} px</b></span><input type="range" data-s="${k}" min="${min}" max="${max}" step="2" value="${SETTINGS[k]}"></label>`;
  const col = (k, label) => `<label class="a-col"><input type="color" data-s="${k}" value="${SETTINGS[k]}" aria-label="${label}"><span>${label}</span></label>`;
  return `<details class="a-sec"><summary>Textos de la tienda</summary>
    <label class="field"><span>Título (portada y encabezado)</span><input data-s="title" value="${esc(SETTINGS.title)}" maxlength="40"></label>
    <label class="field"><span>Subtítulo de la portada</span><textarea data-s="subtitle" rows="3" maxlength="220">${esc(SETTINGS.subtitle)}</textarea></label>
    <label class="field"><span>Texto del pie / aviso</span><textarea data-s="footer" rows="2" maxlength="200">${esc(SETTINGS.footer)}</textarea></label>
  </details>
  <details class="a-sec"><summary>Colores y logo</summary>
    <div class="a-cols">${col("green", "Verde")}${col("gold", "Dorado")}${col("bg", "Fondo")}</div>
    <p class="a-hint">Para el fondo conviene un tono claro, así se siguen leyendo los textos.</p>
    <button type="button" class="link-btn" id="aColors">Volver a los colores originales</button>
    ${rng("logoHeader", "Tamaño del logo en el encabezado", 24, 110)}
    ${rng("logoHero", "Tamaño del logo en la portada", 60, 320)}
    <div class="a-logo">
      <img id="aLogoPv" alt="Logo actual"${SETTINGS.logo ? ` src="${SETTINGS.logo}"` : " hidden"}>
      <label class="a-file">Subir logo<input data-s="logo" type="file" accept="image/*" hidden></label>
      <button type="button" class="a-del" id="aLogoDel">Quitar logo</button>
    </div>
  </details>
  <details class="a-sec"><summary>Encabezado e Instagram</summary>
    <p class="a-hint">Categorías con acceso directo en el encabezado:</p>
    <div class="a-navs">${realCats().map((c) => `<label class="a-check"><input type="checkbox" data-nav="${esc(c)}"${(SETTINGS.navCats || []).includes(c) ? " checked" : ""}> ${esc(c)}</label>`).join("")}</div>
    <label class="field"><span>Instagram (usuario o enlace)</span><input data-s="instagram" value="${esc(SETTINGS.instagram || "")}" placeholder="@efectomatero o instagram.com/efectomatero" maxlength="120"></label>
    <p class="a-hint">Si lo dejás vacío, el botón de Instagram no se muestra.</p>
  </details>
  <details class="a-sec"><summary>Barra de avisos</summary>
    <label class="a-check"><input type="checkbox" data-s="promoOn"${SETTINGS.promoOn === false ? "" : " checked"}> Mostrar la barra de avisos</label>
    <label class="field"><span>Avisos (uno por línea, se van alternando)</span><textarea data-s="promos" rows="4" maxlength="500">${esc((SETTINGS.promos || []).join("\n"))}</textarea></label>
    <p class="a-hint">Hasta 6 avisos. Tocando la barra se pasa al siguiente.</p>
  </details>
  <details class="a-sec"><summary>Portada (fondo y frase)</summary>
    <label class="field"><span>Frase corta sobre el título</span><input data-s="tagline" value="${esc(SETTINGS.tagline || "")}" maxlength="60" placeholder="Ej: El ritual de cada ronda"></label>
    <div class="a-logo">
      <img id="aHeroPv" alt="Fondo actual"${SETTINGS.heroBg ? ` src="${esc(SETTINGS.heroBg)}"` : " hidden"}>
      <label class="a-file">Subir imagen de fondo<input data-s="heroFile" type="file" accept="image/*" hidden></label>
      <button type="button" class="a-del" id="aHeroDel">Quitar imagen</button>
    </div>
    <label class="field"><span>o ruta/URL de la imagen (ej: img/portada.jpg)</span><input data-s="heroBg" value="${esc(/^data:/i.test(SETTINGS.heroBg || "") ? "" : (SETTINGS.heroBg || ""))}" placeholder="img/portada.jpg" maxlength="300"></label>
    <label class="a-range"><span>Oscurecido de la imagen: <b>${SETTINGS.heroDim == null ? 55 : SETTINGS.heroDim} %</b></span><input type="range" data-s="heroDim" data-unit="%" min="0" max="90" step="5" value="${SETTINGS.heroDim == null ? 55 : SETTINGS.heroDim}"></label>
    <p class="a-hint">Sin imagen, la portada muestra un patrón matero sutil. Un oscurecido de 40 a 65 % suele leerse bien.</p>
  </details>`;
}

function adminLogin() {
  dlg.innerHTML = `<form class="a-login">
    <h2>Administrador</h2>
    <label class="field"><span>Clave</span><input id="aPass" type="password" autocomplete="current-password"></label>
    <p class="error" id="aErr" hidden>Clave incorrecta. Probá de nuevo.</p>
    <button class="btn gold">Entrar</button>
    <button type="button" class="link-btn" data-aclose>Cancelar</button>
  </form>`;
  dlg.showModal();
  dlg.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    if ($("#aPass").value === ADMIN_PASSWORD) adminPanel(); else $("#aErr").hidden = false;
  };
}

const MAX_EXTRA = 8;
const thumbsHTML = (p) => (p.imgs || []).map((src, i) => `<span class="a-th">${photoTag(src, "")}<button type="button" data-delimg="${i}" aria-label="Quitar foto extra ${i + 1}">✕</button></span>`).join("");

function rowHTML(p) {
  const opts = realCats().map((c) => `<option value="${esc(c)}"${c === p.cat ? " selected" : ""}>${esc(c)}</option>`).join("");
  return `<div class="a-row" data-id="${p.id}">
    ${imgTag(p)}
    <div class="a-f">
      <input data-f="name" value="${esc(p.name)}" aria-label="Nombre">
      <input data-f="price" type="number" min="0" step="100" value="${p.price}" aria-label="Precio">
      <textarea data-f="desc" rows="2" aria-label="Descripción">${esc(p.desc)}</textarea>
      <textarea data-f="info" rows="2" placeholder="Info extra (medidas, materiales, cuidados…)" aria-label="Información extra">${esc(p.info || "")}</textarea>
      <input data-f="video" type="url" inputmode="url" placeholder="Video: enlace de YouTube/Shorts o URL (.mp4)" value="${esc(p.video || "")}" aria-label="Video">
      <div class="a-meta">
        <select data-f="cat" aria-label="Categoría">${opts}</select>
        <label class="a-check"><input type="checkbox" data-f="featured"${p.featured ? " checked" : ""}> Destacado</label>
        <label class="a-check"><input type="checkbox" data-f="freeShip"${p.freeShip ? " checked" : ""}> Envío gratis</label>
      </div>
      <div class="a-act">
        <label class="a-file">Cambiar foto<input data-f="img" type="file" accept="image/*" hidden></label>
        <button type="button" class="a-del" data-delp="${p.id}">Eliminar</button>
      </div>
      <div class="a-gal"><div class="a-ths">${thumbsHTML(p)}</div><label class="a-file">+ Fotos extra<input data-f="imgs" type="file" accept="image/*" multiple hidden></label></div>
    </div>
  </div>`;
}

function adminPanel(note) {
  const old = dlg.querySelector(".a-body"), top = old ? old.scrollTop : 0;
  dlg.innerHTML = `<div class="a-head"><h2>Panel de administrador</h2><button class="icon-btn" data-aclose aria-label="Cerrar panel">✕</button></div>
    <div class="a-body">
    <p class="a-note">Los cambios se ven al instante en esta tienda. Para publicarlos, descargá app.js y subilo a GitHub.</p>
    ${lookHTML()}
    <div class="a-cats">
      <strong>Categorías</strong>
      <div class="a-chips">${realCats().map((c) => `<span class="a-chip">${esc(c)}<button type="button" data-delcat="${esc(c)}" aria-label="Eliminar categoría ${esc(c)}">✕</button></span>`).join("")}</div>
      <form class="a-addcat"><input id="aCat" placeholder="Nueva categoría" maxlength="24" aria-label="Nueva categoría"><button class="btn gold">Agregar</button></form>
    </div>
    <div class="a-bar"><strong>Productos (${PRODUCTS.length})</strong><button type="button" class="btn gold" id="aAdd">+ Agregar producto</button></div>
    <div class="a-list">${PRODUCTS.map(rowHTML).join("")}</div>
    </div>
    <div class="a-foot">
      <button class="btn gold" id="aDl">Descargar app.js</button>
      <button class="link-btn" id="aReset">Descartar cambios</button>
      <span id="aMsg" role="status"></span>
    </div>`;
  dlg.querySelector(".a-body").scrollTop = top;
  if (note) msg(note);
}

function addProduct() {
  if (!realCats().length) return msg("Primero agregá una categoría.");
  const id = Math.max(0, ...PRODUCTS.map((p) => p.id)) + 1;
  PRODUCTS.unshift({ id, name: "Nuevo producto", cat: realCats()[0], price: 0, featured: false, freeShip: false, imgs: [], img: "img/nuevo-" + id + ".jpg", desc: "Descripción del producto.", info: "", video: "" });
  commit();
  adminPanel("Producto agregado al principio de la lista. Completá sus datos y subí una foto.");
  const n = dlg.querySelector('.a-list [data-f="name"]');
  n.scrollIntoView({ block: "center" }); n.focus(); n.select();
}
function delProduct(id) {
  const p = find(id);
  if (!p || !confirm(`¿Eliminar «${p.name}»? Se quita de la tienda cuando publiques app.js.`)) return;
  PRODUCTS.splice(PRODUCTS.indexOf(p), 1);
  commit();
  adminPanel("Producto eliminado.");
}
function delCat(c) {
  const n = PRODUCTS.filter((p) => p.cat === c).length;
  if (n) return msg(`No se puede eliminar «${c}»: tiene ${n} producto${n > 1 ? "s" : ""}. Cambialos de categoría o eliminalos primero.`);
  if (!confirm(`¿Eliminar la categoría «${c}»?`)) return;
  CATEGORIES.splice(CATEGORIES.indexOf(c), 1);
  commit();
  adminPanel(`Categoría «${c}» eliminada.`);
}

async function downloadApp() {
  try {
    commit();
    const src = await (await fetch("app.js", { cache: "no-store" })).text();
    const swap = (s, tag, body) => {
      const S = "// ==" + tag + "-" + "START==", E = "// ==" + tag + "-" + "END==";
      const re = new RegExp(S + "[\\s\\S]*?" + E);
      if (!re.test(s)) throw new Error("sin marcadores");
      return s.replace(re, () => S + "\n" + body + "\n" + E);
    };
    let out = swap(src, "PRODUCTS", "const PRODUCTS = [\n" + PRODUCTS.map((p) => "  " + JSON.stringify(p)).join(",\n") + "\n];");
    out = swap(out, "CATEGORIES", "const CATEGORIES = " + JSON.stringify(CATEGORIES) + ";");
    out = swap(out, "SETTINGS", "const SETTINGS = " + JSON.stringify(SETTINGS, null, 2) + ";");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([out], { type: "text/javascript" }));
    a.download = "app.js";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    msg("Listo: app.js descargado. Subilo a GitHub reemplazando el anterior.");
  } catch (e) {
    msg(e.message === "sin marcadores"
      ? "El app.js publicado es una versión anterior. Subí primero esta versión nueva a GitHub y volvé a intentar."
      : "No se pudo generar el archivo. Abrí la tienda desde GitHub Pages (o un servidor local), no como archivo suelto.");
  }
}

dlg.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.hasAttribute("data-aclose")) dlg.close();
  else if (t.id === "aDl") downloadApp();
  else if (t.id === "aAdd") addProduct();
  else if (t.id === "aHeroDel") {
    SETTINGS.heroBg = ""; commit(); applyLook();
    $("#aHeroPv").hidden = true;
    const tx = dlg.querySelector('input[data-s="heroBg"]'); if (tx) tx.value = "";
    msg("Imagen de portada quitada.");
  }
  else if (t.dataset.delimg !== undefined) {
    const row = t.closest(".a-row"), p = find(Number(row.dataset.id));
    p.imgs = (p.imgs || []).filter((_, i) => i !== Number(t.dataset.delimg));
    commit(); row.querySelector(".a-ths").innerHTML = thumbsHTML(p); msg("Foto quitada.");
  }
  else if (t.id === "aLogoDel") { SETTINGS.logo = ""; commit(); applyLook(); $("#aLogoPv").hidden = true; msg("Logo quitado."); }
  else if (t.id === "aColors") {
    Object.assign(SETTINGS, COLOR_DEFAULTS); commit(); applyLook();
    dlg.querySelectorAll("input[type=color]").forEach((i) => { i.value = SETTINGS[i.dataset.s]; });
    msg("Colores originales restaurados.");
  }
  else if (t.dataset.delp) delProduct(Number(t.dataset.delp));
  else if (t.dataset.delcat) delCat(t.dataset.delcat);
  else if (t.id === "aReset" && confirm("¿Descartar todos los cambios sin publicar?")) {
    try { localStorage.removeItem(DRAFT_KEY); } catch (x) {}
    location.reload();
  }
});
dlg.addEventListener("submit", (e) => {
  if (!e.target.classList.contains("a-addcat")) return;
  e.preventDefault();
  const n = $("#aCat").value.trim().replace(/\s+/g, " ");
  if (!n) return msg("Escribí el nombre de la categoría.");
  if (CATEGORIES.some((c) => c.toLowerCase() === n.toLowerCase())) return msg("Esa categoría ya existe.");
  CATEGORIES.push(n);
  commit();
  adminPanel(`Categoría «${n}» agregada.`);
});
dlg.addEventListener("input", (e) => {
  const s = e.target.dataset.s;
  if (s === "promoOn") return setSetting(s, e.target.checked);
  if (s === "promos") return setSetting(s, e.target.value.split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 6));
  if (s && s !== "logo" && s !== "heroFile") {
    const r = e.target.type === "range";
    if (r) e.target.parentElement.querySelector("b").textContent = e.target.value + " " + (e.target.dataset.unit || "px");
    if (s === "instagram") msg(e.target.value.trim() && !instagramUrl(e.target.value) ? "Escribí un usuario (por ejemplo @efectomatero) o un enlace de instagram.com." : "");
    return setSetting(s, r ? Number(e.target.value) : e.target.value);
  }
  const f = e.target.dataset.f, row = e.target.closest(".a-row");
  if (!row || !["name", "price", "desc", "info", "video"].includes(f)) return;
  if (f === "video" && e.target.value.trim() && !videoInfo(e.target.value)) msg("El enlace del video debe empezar con http:// o https://.");
  setField(Number(row.dataset.id), f, f === "price" ? Math.max(0, Number(e.target.value) || 0) : e.target.value);
});
dlg.addEventListener("change", async (e) => {
  if (e.target.dataset.nav) {
    const c = e.target.dataset.nav, a = (SETTINGS.navCats || []).filter((x) => x !== c);
    if (e.target.checked) a.push(c);
    SETTINGS.navCats = CATEGORIES.filter((x) => a.includes(x));
    commit();
    return;
  }
  if (e.target.dataset.s === "heroFile" && e.target.files[0]) {
    try {
      const data = await compress(e.target.files[0], 1600, 0.68);
      msg("Imagen de portada actualizada y comprimida.");
      SETTINGS.heroBg = data; commit(); applyLook();
      const pv = $("#aHeroPv"); pv.src = data; pv.hidden = false;
      const tx = dlg.querySelector('input[data-s="heroBg"]'); if (tx) tx.value = "";
    } catch (x) { msg("No se pudo leer esa imagen. Probá con otra (JPG o PNG)."); }
    return;
  }
  if (e.target.dataset.s === "logo" && e.target.files[0]) {
    try {
      SETTINGS.logo = await compress(e.target.files[0], 360, 0.85, true);
      commit(); applyLook();
      const pv = $("#aLogoPv"); pv.src = SETTINGS.logo; pv.hidden = false;
      msg("Logo actualizado y comprimido.");
    } catch (x) { msg("No se pudo leer esa imagen. Probá con otra (PNG o JPG)."); }
    return;
  }
  const f = e.target.dataset.f, row = e.target.closest(".a-row");
  if (!row) return;
  const id = Number(row.dataset.id);
  if (f === "cat") setField(id, "cat", e.target.value, true);
  else if (f === "featured") setField(id, "featured", e.target.checked, true);
  else if (f === "freeShip") setField(id, "freeShip", e.target.checked, true);
  else if (f === "imgs" && e.target.files.length) {
    const p = find(id), files = [...e.target.files].slice(0, Math.max(0, MAX_EXTRA - (p.imgs || []).length));
    if (!files.length) msg(`Máximo ${MAX_EXTRA} fotos extra por producto.`);
    else {
      try {
        const added = await Promise.all(files.map((file) => compress(file, 640, 0.7)));
        msg(`${added.length} foto${added.length > 1 ? "s" : ""} extra agregada${added.length > 1 ? "s" : ""}.`);
        setField(id, "imgs", [...(p.imgs || []), ...added], true);
        row.querySelector(".a-ths").innerHTML = thumbsHTML(find(id));
      } catch (x) { msg("No se pudo leer alguna imagen. Probá con otras (JPG o PNG)."); }
    }
    e.target.value = "";
  }
  else if (f === "img" && e.target.files[0]) {
    try {
      const data = await compress(e.target.files[0]);
      setField(id, "img", data, true);
      row.querySelector("img").src = data;
      msg("Foto actualizada y comprimida.");
    } catch (x) { msg("No se pudo leer esa imagen. Probá con otra (JPG o PNG)."); }
  }
});
// Acceso oculto al panel: Ctrl+Shift+A, Alt+Shift+A o #admin en la URL
function openAdmin() { if (!dlg.open) adminLogin(); }
document.addEventListener("keydown", (e) => {
  if (e.shiftKey && (e.ctrlKey || e.altKey) && e.code === "KeyA") { e.preventDefault(); openAdmin(); }
});
function checkAdminHash() {
  if (location.hash.toLowerCase() !== "#admin") return;
  history.replaceState(null, "", location.pathname + location.search); // deja la URL limpia
  openAdmin();
}
window.addEventListener("hashchange", checkAdminHash);
checkAdminHash();

applyDraft();
applyLook();
cart = loadCart();
refreshAll();

/* ============================================================
   Detalle de producto y opciones de envío
   ============================================================ */
const pdlg = document.createElement("dialog");
pdlg.className = "pdetail";
document.body.appendChild(pdlg);

// Reconoce enlaces de YouTube (watch, youtu.be, Shorts, embed) o URLs de video directas
// Fotos del producto: la principal (la de la tarjeta) + las extra
const photosOf = (p) => [p.img, ...(p.imgs || [])].filter(Boolean);
function photoTag(src, alt) {
  return `<img src="${esc(src || placeholder())}" alt="${esc(alt || "")}" loading="lazy" onerror="this.onerror=null;this.src='${placeholder()}'">`;
}
function videoInfo(u) {
  u = (u || "").trim();
  if (!/^https?:\/\//i.test(u)) return null;
  const m = u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/|v\/))([\w-]{11})/i);
  return m ? { yt: m[1] } : { file: u };
}
function videoHTML(url) {
  const v = videoInfo(url);
  if (!v) return "";
  if (v.yt) return `<iframe src="https://www.youtube-nocookie.com/embed/${v.yt}?rel=0&playsinline=1&autoplay=1" title="Video del producto" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  return `<video src="${esc(v.file)}" controls autoplay playsinline preload="metadata"></video>`;
}
// Alterna entre foto y video (el video se crea al elegirlo y se detiene al volver a la foto)
function setMedia(key) {
  const box = pdlg.querySelector(".pd-img"), p = find(Number(pdlg.dataset.id));
  if (!box || !p) return;
  const vd = box.querySelector(".pd-video"), ph = box.querySelector(".pd-photo"), vid = key === "video";
  if (vd) { vd.innerHTML = vid ? videoHTML(p.video) : ""; vd.hidden = !vid; }
  ph.hidden = vid;
  if (!vid) ph.innerHTML = photoTag(photosOf(p)[Number(key)] || "", p.name);
  box.querySelectorAll("[data-pmedia]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.pmedia === String(key))));
}

function openDetail(id) {
  const p = find(id);
  if (!p) return;
  const photos = photosOf(p), hasVid = !!videoInfo(p.video);
  const thumbs = photos.length + (hasVid ? 1 : 0) > 1
    ? `<div class="pd-thumbs" role="group" aria-label="Fotos y video">${photos.map((src, i) => `<button type="button" data-pmedia="${i}" aria-pressed="${i === 0}" aria-label="Foto ${i + 1}">${photoTag(src, "")}</button>`).join("")}${hasVid ? '<button type="button" class="pd-vthumb" data-pmedia="video" aria-pressed="false" aria-label="Ver video">▶</button>' : ""}</div>`
    : "";
  pdlg.innerHTML = `<button class="pd-close" data-pclose aria-label="Cerrar detalle">✕</button>
    <div class="pd-img">
      <div class="pd-stage">
        <div class="pd-photo">${photoTag(photos[0] || "", p.name)}</div>
        ${hasVid ? '<div class="pd-video" hidden></div>' : ""}
      </div>
      ${thumbs}
    </div>
    <div class="pd-body">
      <span class="pd-cat">${esc(p.cat)}</span>
      ${p.freeShip ? '<span class="tag free pd-free">ENVÍO GRATIS</span>' : ""}
      <h2>${esc(p.name)}</h2>
      <div class="price">${money(p.price)}</div>
      <p>${esc(p.desc)}</p>
      ${p.info ? `<div class="pd-info"><strong>Más información</strong><p>${esc(p.info)}</p></div>` : ""}
      <button class="btn gold pd-buy" data-buy="${p.id}">Comprar</button>
    </div>`;
  pdlg.dataset.id = p.id;
  pdlg.showModal();
}
pdlg.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (e.target === pdlg || (b && b.hasAttribute("data-pclose"))) pdlg.close();
  else if (b && b.dataset.pmedia) setMedia(b.dataset.pmedia);
  else if (b && b.dataset.buy) { change(Number(b.dataset.buy), 1); pdlg.close(); openCart(); }
});

pdlg.addEventListener("close", () => { pdlg.innerHTML = ""; }); // corta el video al cerrar

const SHIP_KEY = "efecto-matero-ship-v1";
const shipState = () => ({
  mode: document.querySelector('input[name="ship"]:checked').value,
  zone: $("#shipZone").value,
  addr: $("#shipAddr").value.trim(),
  pay: (document.querySelector('input[name="pay"]:checked') || {}).value || "Efectivo"
});
function syncShip() {
  const sh = shipState();
  $("#shipExtra").hidden = sh.mode !== "envio";
  try { localStorage.setItem(SHIP_KEY, JSON.stringify(sh)); } catch (e) {}
}
["input", "change"].forEach((ev) => $("#drawer").addEventListener(ev, (e) => { if (e.target.closest(".ship")) syncShip(); }));
try {
  const sh = JSON.parse(localStorage.getItem(SHIP_KEY));
  if (sh) {
    document.querySelector(`input[name="ship"][value="${sh.mode === "envio" ? "envio" : "retiro"}"]`).checked = true;
    $("#shipZone").value = sh.zone === "Banda" ? "Banda" : "Capital";
    $("#shipAddr").value = sh.addr || "";
    const pr = document.querySelector(`input[name="pay"][value="${sh.pay === "Transferencia" ? "Transferencia" : "Efectivo"}"]`);
    if (pr) pr.checked = true;
  }
} catch (e) {}
syncShip();

/* ============================================================
   Aparición suave al hacer scroll (scroll reveal)
   Mejora progresiva: con movimiento reducido, sin soporte o ante
   cualquier error, todo queda visible desde el principio.
   ============================================================ */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches || !("IntersectionObserver" in window)) return;
  const pending = new Set();
  const show = (el) => {
    pending.delete(el);
    el.classList.remove("rv-pre");
    setTimeout(() => { el.classList.remove("rv"); el.style.transitionDelay = ""; }, 1200);
  };
  try {
    const io = new IntersectionObserver((entries) => {
      let i = 0;
      entries.filter((en) => en.isIntersecting).forEach((en) => {
        en.target.style.transitionDelay = Math.min(i++, 5) * 70 + "ms";
        io.unobserve(en.target);
        show(en.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".section h2, .chips, .card, .foot").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return; // ya visible al cargar
      el.classList.add("rv", "rv-pre");
      pending.add(el);
      io.observe(el);
    });
    const onChange = () => { if (reduce.matches) { io.disconnect(); [...pending].forEach(show); } };
    if (reduce.addEventListener) reduce.addEventListener("change", onChange);
  } catch (e) {
    document.querySelectorAll(".rv-pre").forEach((el) => el.classList.remove("rv-pre"));
  }
})();

/* Barra de avisos: pausa con el mouse y avance al tocar */
(function () {
  const bar = $("#promo");
  if (!bar) return;
  if (window.matchMedia("(hover: hover)").matches) {
    bar.addEventListener("mouseenter", () => { promoPaused = true; });
    bar.addEventListener("mouseleave", () => { promoPaused = false; });
  }
  bar.addEventListener("click", () => { if (promoList().length > 1) showPromo(promoIdx + 1); });
})();
