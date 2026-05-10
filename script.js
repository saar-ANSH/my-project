const $$ = (sel, root = document) => root.querySelector(sel);
const $$$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function formatINR(n) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return `₹${Math.round(n)}`;
  }
}

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

// Demo dataset (static)
const restaurants = [
  {
    id: "r1",
    name: "Spice Route Kitchen",
    rating: 4.4,
    deliveryMin: 25,
    deliveryMax: 35,
    costForTwo: 450,
    vegOnly: false,
    distanceKm: 2.1,
    tags: ["North Indian", "Biryani", "Kebabs"],
    deal: "Flat 20% OFF",
    menu: [
      {
        id: "m1",
        name: "Chicken Dum Biryani",
        desc: "Slow-cooked aromatic basmati with tender chicken.",
        price: 249,
        veg: false,
      },
      { id: "m2", name: "Paneer Butter Masala", desc: "Creamy, rich, crowd favorite.", price: 219, veg: true },
      { id: "m3", name: "Garlic Naan", desc: "Soft naan brushed with garlic butter.", price: 55, veg: true },
    ],
    category: "Biryani",
  },
  {
    id: "r2",
    name: "Green Bowl Co.",
    rating: 4.2,
    deliveryMin: 20,
    deliveryMax: 30,
    costForTwo: 380,
    vegOnly: true,
    distanceKm: 1.4,
    tags: ["Healthy", "Salads", "Bowls"],
    deal: "Free delivery",
    menu: [
      { id: "m1", name: "Protein Paneer Bowl", desc: "Paneer + quinoa + greens + dressing.", price: 239, veg: true },
      { id: "m2", name: "Avocado Veg Salad", desc: "Fresh, crunchy, zesty.", price: 219, veg: true },
      { id: "m3", name: "Cold Coffee (No Sugar)", desc: "Strong & smooth.", price: 129, veg: true },
    ],
    category: "Healthy",
  },
  {
    id: "r3",
    name: "Pizza Town",
    rating: 4.0,
    deliveryMin: 30,
    deliveryMax: 45,
    costForTwo: 550,
    vegOnly: false,
    distanceKm: 3.6,
    tags: ["Pizza", "Italian", "Sides"],
    deal: "Buy 1 Get 1",
    menu: [
      { id: "m1", name: "Margherita Pizza", desc: "Classic cheese & basil.", price: 299, veg: true },
      { id: "m2", name: "Pepperoni Pizza", desc: "Spicy pepperoni & mozzarella.", price: 399, veg: false },
      { id: "m3", name: "Garlic Bread", desc: "Crispy, buttery, addictive.", price: 149, veg: true },
    ],
    category: "Pizza",
  },
  {
    id: "r4",
    name: "Wok & Roll",
    rating: 4.5,
    deliveryMin: 18,
    deliveryMax: 28,
    costForTwo: 480,
    vegOnly: false,
    distanceKm: 1.9,
    tags: ["Chinese", "Noodles", "Dimsum"],
    deal: "Up to 30% OFF",
    menu: [
      { id: "m1", name: "Hakka Noodles", desc: "Smoky stir-fried noodles.", price: 189, veg: true },
      { id: "m2", name: "Chicken Manchurian", desc: "Crispy chicken in tangy sauce.", price: 229, veg: false },
      { id: "m3", name: "Veg Dimsums (6)", desc: "Steamed, juicy, and light.", price: 199, veg: true },
    ],
    category: "Chinese",
  },
  {
    id: "r5",
    name: "Sweet Street",
    rating: 4.3,
    deliveryMin: 22,
    deliveryMax: 32,
    costForTwo: 320,
    vegOnly: true,
    distanceKm: 2.6,
    tags: ["Desserts", "Ice Cream", "Shakes"],
    deal: "₹75 OFF",
    menu: [
      { id: "m1", name: "Chocolate Brownie Sundae", desc: "Warm brownie + cold ice cream.", price: 179, veg: true },
      { id: "m2", name: "Mango Shake", desc: "Seasonal, thick, and creamy.", price: 149, veg: true },
      { id: "m3", name: "Gulab Jamun (2)", desc: "Soft, syrupy goodness.", price: 99, veg: true },
    ],
    category: "Desserts",
  },
  {
    id: "r6",
    name: "Cafe Brew & Bite",
    rating: 4.1,
    deliveryMin: 28,
    deliveryMax: 40,
    costForTwo: 420,
    vegOnly: false,
    distanceKm: 3.1,
    tags: ["Cafe", "Sandwiches", "Coffee"],
    deal: "Combo deals",
    menu: [
      { id: "m1", name: "Grilled Cheese Sandwich", desc: "Golden crust, gooey center.", price: 199, veg: true },
      { id: "m2", name: "Chicken Club Sandwich", desc: "Classic stack with fries.", price: 259, veg: false },
      { id: "m3", name: "Cappuccino", desc: "Foamy and balanced.", price: 139, veg: true },
    ],
    category: "Cafe",
  },
];

const allCategories = [
  { id: "All", label: "All", dot: "#111827" },
  { id: "Biryani", label: "Biryani", dot: "#ef4f5f" },
  { id: "Pizza", label: "Pizza", dot: "#f59e0b" },
  { id: "Chinese", label: "Chinese", dot: "#2563eb" },
  { id: "Healthy", label: "Healthy", dot: "#16a34a" },
  { id: "Desserts", label: "Desserts", dot: "#a855f7" },
  { id: "Cafe", label: "Cafe", dot: "#0ea5e9" },
];

const state = {
  search: "",
  category: "All",
  rating4: false,
  fast30: false,
  vegOnly: false,
  sort: "reco",
  cart: new Map(), // key: `${rid}:${mid}` -> { rid, mid, name, price, qty }
  openRid: null,
  theme: "light",
};

function cartKey(rid, mid) {
  return `${rid}:${mid}`;
}

function cartCount() {
  let n = 0;
  for (const line of state.cart.values()) n += line.qty;
  return n;
}

function cartSubtotal() {
  let n = 0;
  for (const line of state.cart.values()) n += line.qty * line.price;
  return n;
}

function deliveryFee(subtotal) {
  if (subtotal === 0) return 0;
  if (subtotal >= 499) return 0;
  return 29;
}

function getFilteredRestaurants() {
  const q = state.search.trim().toLowerCase();
  let list = restaurants.slice();

  if (state.category !== "All") {
    list = list.filter((r) => r.category === state.category);
  }

  if (state.rating4) list = list.filter((r) => r.rating >= 4.0);
  if (state.fast30) list = list.filter((r) => r.deliveryMin <= 30);
  if (state.vegOnly) list = list.filter((r) => r.vegOnly);

  if (q) {
    list = list.filter((r) => {
      const inRestaurant =
        r.name.toLowerCase().includes(q) ||
        r.tags.join(" ").toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q);
      const inMenu = r.menu.some(
        (m) => m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q)
      );
      return inRestaurant || inMenu;
    });
  }

  if (state.sort === "rating") {
    list.sort((a, b) => b.rating - a.rating);
  } else if (state.sort === "time") {
    list.sort((a, b) => a.deliveryMin - b.deliveryMin);
  } else if (state.sort === "costLow") {
    list.sort((a, b) => a.costForTwo - b.costForTwo);
  } else {
    // "reco": simple heuristic
    list.sort((a, b) => {
      const sa = a.rating * 2 - a.deliveryMin / 20 - a.distanceKm / 4;
      const sb = b.rating * 2 - b.deliveryMin / 20 - b.distanceKm / 4;
      return sb - sa;
    });
  }

  return list;
}

function el(tag, className, attrs) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "text") node.textContent = String(v);
      else if (k === "html") node.innerHTML = String(v);
      else if (v === true) node.setAttribute(k, "");
      else if (v === false || v == null) continue;
      else node.setAttribute(k, String(v));
    }
  }
  return node;
}

function setTheme(theme) {
  state.theme = theme;
  if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.removeAttribute("data-theme");
  try {
    localStorage.setItem("zesty_theme", theme);
  } catch {
    // ignore
  }
}

function renderCategories() {
  const wrap = $("#categories");
  if (!wrap) return;
  wrap.innerHTML = "";

  for (const c of allCategories) {
    const btn = el("button", `chip ${state.category === c.id ? "chip--active" : ""}`, {
      type: "button",
      "data-cat": c.id,
      "aria-pressed": state.category === c.id ? "true" : "false",
    });
    const dot = el("span", "chip__dot", {});
    dot.style.background = c.dot;
    btn.append(dot, el("span", "", { text: c.label }));
    wrap.append(btn);
  }
}

function restaurantCard(r) {
  const card = el("div", "card rCard", { role: "button", tabindex: "0", "data-rid": r.id });

  const hero = el("div", "rCard__hero", {});
  const pill = el("div", "rCard__pill", { text: r.deal });
  hero.append(pill);

  const body = el("div", "rCard__body", {});

  const top = el("div", "rCard__top", {});
  top.append(el("div", "rCard__name", { text: r.name }));
  const rating = el("div", "rCard__rating", { "aria-label": `Rating ${r.rating}`, text: `★ ${r.rating.toFixed(1)}` });
  top.append(rating);

  const meta = el("div", "rCard__meta", {});
  meta.append(
    el("span", "", { html: `<strong>${r.deliveryMin}-${r.deliveryMax} min</strong> delivery` }),
    el("span", "", { html: `<strong>${formatINR(r.costForTwo)}</strong> for two` }),
    el("span", "", { html: `<strong>${r.distanceKm.toFixed(1)} km</strong> away` })
  );

  const tags = el("div", "rCard__tags", {});
  if (r.vegOnly) tags.append(el("span", "tag tag--veg", { text: "Veg" }));
  tags.append(el("span", "tag", { text: r.category }));
  tags.append(el("span", "tag tag--deal", { text: r.deal }));

  body.append(top, meta, tags);
  card.append(hero, body);
  return card;
}

function renderRestaurants() {
  const grid = $("#restaurants");
  const meta = $("#resultsMeta");
  const empty = $("#emptyState");
  if (!grid || !meta || !empty) return;

  const list = getFilteredRestaurants();
  grid.innerHTML = "";

  const filters = [];
  if (state.category !== "All") filters.push(state.category);
  if (state.rating4) filters.push("4.0+ rating");
  if (state.fast30) filters.push("under 30 min");
  if (state.vegOnly) filters.push("veg only");
  if (state.search.trim()) filters.push(`matching “${state.search.trim()}”`);

  meta.textContent =
    filters.length === 0
      ? `Showing ${list.length} restaurants near you`
      : `Showing ${list.length} restaurants • ${filters.join(" • ")}`;

  if (list.length === 0) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  for (const r of list) grid.append(restaurantCard(r));
}

function openModal(rid) {
  const r = restaurants.find((x) => x.id === rid);
  if (!r) return;
  state.openRid = rid;

  const modal = $("#modal");
  const title = $("#modalTitle");
  const meta = $("#modalMeta");
  const body = $("#modalBody");
  if (!modal || !title || !meta || !body) return;

  title.textContent = r.name;
  meta.textContent = `${r.deliveryMin}-${r.deliveryMax} min • ${r.vegOnly ? "Veg only" : "Veg & non-veg"} • ${r.tags.join(" · ")}`;

  body.innerHTML = "";
  for (const m of r.menu) {
    const item = el("div", "menuItem", { "data-mid": m.id });
    const left = el("div", "", {});
    const kicker = el("div", "kicker", {});
    kicker.append(el("span", `dot ${m.veg ? "dot--veg" : "dot--nonveg"}`, {}));
    kicker.append(el("span", "", { text: m.veg ? "Veg" : "Non-veg" }));

    left.append(kicker, el("div", "menuItem__name", { text: m.name }), el("div", "menuItem__desc", { text: m.desc }));

    const right = el("div", "menuItem__right", {});
    right.append(el("div", "price mono", { text: formatINR(m.price) }));

    const btn = el("button", "btn primary", { type: "button", "data-add": "true", text: "Add" });
    btn.dataset.rid = r.id;
    btn.dataset.mid = m.id;
    right.append(btn);

    item.append(left, right);
    body.append(item);
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = $("#modal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  state.openRid = null;
}

function addToCart(rid, mid, delta = 1) {
  const r = restaurants.find((x) => x.id === rid);
  if (!r) return;
  const m = r.menu.find((x) => x.id === mid);
  if (!m) return;

  const key = cartKey(rid, mid);
  const prev = state.cart.get(key);
  const qty = clamp((prev?.qty ?? 0) + delta, 0, 99);
  if (qty <= 0) state.cart.delete(key);
  else {
    state.cart.set(key, {
      rid,
      mid,
      name: m.name,
      price: m.price,
      qty,
      restName: r.name,
    });
  }
  renderCart();
}

function clearCart() {
  state.cart.clear();
  renderCart();
}

function renderCart() {
  const lines = $("#cartLines");
  const countEl = $("#cartCount");
  const subtotalEl = $("#subtotalText");
  const deliveryEl = $("#deliveryText");
  const totalEl = $("#totalText");
  const checkoutBtn = $("#checkoutBtn");
  if (!lines || !countEl || !subtotalEl || !deliveryEl || !totalEl || !checkoutBtn) return;

  lines.innerHTML = "";
  const count = cartCount();
  countEl.textContent = String(count);

  if (count === 0) {
    lines.append(
      el("div", "muted", { text: "Your cart is empty. Open a restaurant and add items." })
    );
  } else {
    for (const line of state.cart.values()) {
      const row = el("div", "cartLine", {});
      const left = el("div", "", {});
      left.append(
        el("div", "cartLine__name", { text: line.name }),
        el("div", "cartLine__sub", { text: `${line.restName} • ${formatINR(line.price)} each` })
      );

      const qty = el("div", "qty", {});
      const dec = el("button", "qty__btn", { type: "button", "aria-label": `Decrease ${line.name}`, text: "−" });
      dec.addEventListener("click", () => addToCart(line.rid, line.mid, -1));
      const n = el("div", "qty__n mono", { text: String(line.qty) });
      const inc = el("button", "qty__btn", { type: "button", "aria-label": `Increase ${line.name}`, text: "+" });
      inc.addEventListener("click", () => addToCart(line.rid, line.mid, 1));
      qty.append(dec, n, inc);

      row.append(left, qty);
      lines.append(row);
    }
  }

  const subtotal = cartSubtotal();
  const del = deliveryFee(subtotal);
  const total = subtotal + del;
  subtotalEl.textContent = formatINR(subtotal);
  deliveryEl.textContent = formatINR(del);
  totalEl.textContent = formatINR(total);
  checkoutBtn.disabled = subtotal === 0;
}

function toggleCartOnMobile() {
  const aside = $("#cartAside");
  if (!aside) return;
  const visible = aside.dataset.open === "true";
  aside.dataset.open = visible ? "false" : "true";
  aside.style.display = visible ? "" : "block";
  if (!visible) aside.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toast(msg) {
  // Lightweight, non-blocking: reuse results meta line briefly
  const meta = $("#resultsMeta");
  if (!meta) return;
  const prev = meta.textContent || "";
  meta.textContent = msg;
  window.clearTimeout(toast._t);
  toast._t = window.setTimeout(() => {
    meta.textContent = prev;
  }, 1200);
}
toast._t = 0;

function setToggle(btn, value) {
  btn.setAttribute("aria-pressed", value ? "true" : "false");
}

function onReady() {
  // theme
  let saved = "light";
  try {
    saved = localStorage.getItem("zesty_theme") || "light";
  } catch {
    // ignore
  }
  setTheme(saved === "dark" ? "dark" : "light");

  const themeBtn = $("#themeBtn");
  themeBtn?.addEventListener("click", () => {
    setTheme(state.theme === "dark" ? "light" : "dark");
  });

  // categories
  renderCategories();
  $("#categories")?.addEventListener("click", (e) => {
    const btn = e.target?.closest?.("button[data-cat]");
    if (!btn) return;
    state.category = btn.dataset.cat || "All";
    renderCategories();
    renderRestaurants();
  });

  // search
  const searchInput = $("#searchInput");
  const clearBtn = $("#clearSearchBtn");
  $("#searchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    state.search = searchInput?.value || "";
    renderRestaurants();
  });
  searchInput?.addEventListener("input", () => {
    state.search = searchInput.value;
    renderRestaurants();
  });
  clearBtn?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    state.search = "";
    renderRestaurants();
    searchInput?.focus();
  });

  // filters + sort
  const ratingBtn = $("#filterRatingBtn");
  const fastBtn = $("#filterFastBtn");
  const vegBtn = $("#filterVegBtn");
  const sortSel = $("#sortSelect");

  ratingBtn?.addEventListener("click", () => {
    state.rating4 = !state.rating4;
    setToggle(ratingBtn, state.rating4);
    renderRestaurants();
  });
  fastBtn?.addEventListener("click", () => {
    state.fast30 = !state.fast30;
    setToggle(fastBtn, state.fast30);
    renderRestaurants();
  });
  vegBtn?.addEventListener("click", () => {
    state.vegOnly = !state.vegOnly;
    setToggle(vegBtn, state.vegOnly);
    renderRestaurants();
  });
  sortSel?.addEventListener("change", () => {
    state.sort = sortSel.value || "reco";
    renderRestaurants();
  });

  // restaurants open
  $("#restaurants")?.addEventListener("click", (e) => {
    const card = e.target?.closest?.("[data-rid]");
    if (!card) return;
    openModal(card.dataset.rid);
  });
  $("#restaurants")?.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target?.closest?.("[data-rid]");
    if (!card) return;
    e.preventDefault();
    openModal(card.dataset.rid);
  });

  // modal
  $("#modalCloseBtn")?.addEventListener("click", closeModal);
  $("#modal")?.addEventListener("click", (e) => {
    const close = e.target?.closest?.("[data-close='true']");
    if (close) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  $("#modalBody")?.addEventListener("click", (e) => {
    const btn = e.target?.closest?.("button[data-add='true']");
    if (!btn) return;
    const rid = btn.dataset.rid;
    const mid = btn.dataset.mid;
    if (!rid || !mid) return;
    addToCart(rid, mid, 1);
    toast("Added to cart");
  });

  // cart actions
  $("#clearCartBtn")?.addEventListener("click", clearCart);
  $("#checkoutBtn")?.addEventListener("click", () => {
    if (cartSubtotal() <= 0) return;
    const orderId = `ZST-${uid().slice(0, 6).toUpperCase()}`;
    toast(`Order placed! ${orderId}`);
    clearCart();
  });

  $("#cartBtn")?.addEventListener("click", () => {
    // on desktop: scroll to cart; on mobile: toggle
    if (window.matchMedia("(max-width: 980px)").matches) toggleCartOnMobile();
    else $("#cartAside")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#resetFiltersBtn")?.addEventListener("click", () => {
    state.rating4 = false;
    state.fast30 = false;
    state.vegOnly = false;
    state.category = "All";
    state.search = "";
    if (searchInput) searchInput.value = "";
    setToggle(ratingBtn, false);
    setToggle(fastBtn, false);
    setToggle(vegBtn, false);
    if (sortSel) sortSel.value = "reco";
    state.sort = "reco";
    renderCategories();
    renderRestaurants();
  });
  $("#showAllBtn")?.addEventListener("click", () => {
    state.category = "All";
    renderCategories();
    renderRestaurants();
  });

  renderRestaurants();
  renderCart();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", onReady);
} else {
  onReady();
}

