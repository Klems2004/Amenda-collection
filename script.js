// =====================================================================
// Amanda Shoes: one script for all four pages.
// Each page only runs the parts it needs, because every setup function
// first checks that its elements exist on the current page.
// =====================================================================

// ---------------------------------------------------------------------
// 1. SETTINGS: edit these first. Every page follows.
// ---------------------------------------------------------------------
const CONFIG = {
  name: "Amanda Shoes", // the shop name. Change it to the real brand name.
  ownerName: "Amanda",
  phone: "0915 703 8237",
  whatsapp: "2349157038237", // country code + number, no "+", no spaces, no leading 0
  email: "hello@example.com", // replace with Amanda's real email address
  address: "", // optional: a written address shown on the pages. Empty means no address text is shown
  mapQuery: "Abakaliki, Ebonyi State, Nigeria", // what the map searches for
  hours: "Monday to Saturday, 9:00 am to 6:00 pm", // sample hours: ask Amanda for the real ones
  topbarLeft: "Handmade shoes for women and men",
  aboutText:
    "Write Amanda's own story here: how she started, what she loves about making shoes, and what makes her work different. This text is easy to change in script.js.",
  currency: "₦",

  // Where online orders and contact messages are sent (for example a Formspree address).
  // While these are empty, the forms say clearly that nothing was sent.
  orderEndpoint: "",
  contactEndpoint: "",

  // Set to false when the real products, prices and reviews are in, to hide the sample notice.
  showSampleNotice: false,
  // Products drawn as placeholders (no photo yet). Set to false to hide them until photos are ready.
  showPlaceholderProducts: true,
};

// ---------------------------------------------------------------------
// 2. DATA: types, products and reviews. Edit or add rows here.
//    gender:      "women", "men" or "unisex"
//    img:         file name inside the images folder
//    featured:    true puts the product in "New and most loved" on the home page
//    tag:         "Best seller" or "New", or leave it out
//    placeholder: true means the picture is a drawing until a real photo is added
// ---------------------------------------------------------------------
const TYPES = [
  { id: "slides", name: "Slides and slippers", img: "p-cutout-slides.jpg" },
  { id: "sandals", name: "Sandals and flip-flops", img: "p-knot-sandals.jpg" },
  { id: "loafers", name: "Loafers", img: "ill-loafer-men.svg" },
];

const PRODUCTS = [
  {
    id: "cutout-slides",
    name: "Cut-out Strap Slides",
    type: "slides",
    gender: "women",
    price: 18000,
    tag: "Best seller",
    featured: true,
    note: "Flat, easy slides with a cut-out strap.",
    img: "p-cutout-slides.jpg",
  },
  {
    id: "knot-sandals",
    name: "Knot Strap Sandals",
    type: "sandals",
    gender: "women",
    price: 22000,
    tag: "New",
    featured: true,
    note: "A T-strap with a tied knot and a cushioned sole.",
    img: "p-knot-sandals.jpg",
  },
  {
    id: "gold-button-slides",
    name: "Brown Slides with Gold Button",
    type: "slides",
    gender: "women",
    price: 20000,
    featured: true,
    note: "A wide brown strap with a gold flower button.",
    img: "p-suede-slides.jpg",
  },
  {
    id: "flip-flops",
    name: "Classic Flip-flops",
    type: "sandals",
    gender: "men",
    price: 25000,
    tag: "Best seller",
    featured: true,
    note: "A thick, cushioned sole and a simple thong strap.",
    img: "p-flip-flops.jpg",
  },
  {
    id: "tan-bow-slides",
    name: "Tan Bow Slides",
    type: "slides",
    gender: "women",
    price: 16000,
    tag: "New",
    featured: true,
    note: "Soft tan leather with a stitched bow strap.",
    img: "p-tan-bow-slides.jpg",
  },
  {
    id: "brown-cross-slides",
    name: "Brown Crossover Slides",
    type: "slides",
    gender: "men",
    price: 25000,
    tag: "New",
    featured: true,
    note: "Textured dark brown leather with a firm grip sole.",
    img: "p-brown-cross-slides.jpg",
  },
  {
    id: "orange-toe-loop",
    name: "Orange Toe-loop Sandals",
    type: "sandals",
    gender: "women",
    price: 21000,
    note: "A soft, rounded sole with a bold orange toe loop.",
    img: "p-orange-toe-loop.jpg",
  },
  {
    id: "blue-toe-loop",
    name: "Sky Blue Toe-loop Sandals",
    type: "sandals",
    gender: "women",
    price: 21000,
    note: "The same cushioned shape in a calm sky blue.",
    img: "p-blue-toe-loop.jpg",
  },
  {
    id: "white-woven-slides",
    name: "White Woven Slides",
    type: "slides",
    gender: "women",
    price: 19000,
    note: "Light woven strap with a gold buckle detail.",
    img: "p-white-woven-slides.jpg",
  },
  {
    id: "brown-buckle-sandals",
    name: "Tan Buckle Sandals",
    type: "sandals",
    gender: "unisex",
    price: 24000,
    note: "A leather thong strap with a buckle and a cream sole.",
    img: "p-brown-buckle-sandals.jpg",
  },
  {
    id: "navy-buckle-sandals",
    name: "Navy Buckle Sandals",
    type: "sandals",
    gender: "men",
    price: 25000,
    note: "Navy leather on a thick white sole.",
    img: "p-navy-buckle-sandals.jpg",
  },
  {
    id: "wine-crystal-slides",
    name: "Wine Crystal Slides",
    type: "slides",
    gender: "unisex",
    price: 23000,
    note: "Wine-red straps with a sparkle finish.",
    img: "p-wine-crystal-slides.jpg",
  },
  {
    id: "cream-slides",
    name: "Cream Comfort Slides",
    type: "slides",
    gender: "unisex",
    price: 16000,
    note: "Soft cream slides for every day.",
    img: "ill-slide-cream.svg",
    placeholder: true,
  },
  {
    id: "men-loafers",
    name: "Men's Classic Loafers",
    type: "loafers",
    gender: "men",
    price: 38000,
    note: "Smart loafers with a gold detail.",
    img: "ill-loafer-men.svg",
    placeholder: true,
  },
  {
    id: "black-loafers",
    name: "Black Penny Loafers",
    type: "loafers",
    gender: "women",
    price: 32000,
    note: "Sleek black loafers for work or weekends.",
    img: "ill-loafer-black.svg",
    placeholder: true,
  },
];

// Reviews: replace these samples with real words from real customers (for example from
// WhatsApp messages, with their permission). Remove "sample: true" from each real review.
// The reviews section only appears when there is at least one review.
const REVIEWS = [
  {
    name: "Lucy",
    text: "Comfortable from the very first day. I get asked where I bought them.",
    stars: 5,
    sample: false,
  },
  {
    name: "John",
    text: "Nice finishing and good size. Delivery was easy to arrange.",
    stars: 5,
    sample: false,
  },
  {
    name: "Mary",
    text: "I ordered on WhatsApp and Amanda replied quickly with everything I needed.",
    stars: 5,
    sample: false,
  },
];

const GENDERS = [
  { id: "all", name: "Everyone" },
  { id: "women", name: "Women" },
  { id: "men", name: "Men" },
];

// ---------------------------------------------------------------------
// 3. SMALL HELPERS
// ---------------------------------------------------------------------
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) =>
  Array.from(root.querySelectorAll(selector));

// el("p", "note", "Hello") makes <p class="note">Hello</p>. textContent keeps text safe.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const money = (amount) => CONFIG.currency + amount.toLocaleString("en-NG");
const whatsappLink = (message) =>
  `https://wa.me/${CONFIG.whatsapp}` +
  (message ? `?text=${encodeURIComponent(message)}` : "");
const visibleProducts = () =>
  PRODUCTS.filter((p) => CONFIG.showPlaceholderProducts || !p.placeholder);
const productById = (id) => PRODUCTS.find((p) => p.id === id);
const typeName = (id) => TYPES.find((t) => t.id === id).name;
const genderName = (g) =>
  ({ women: "Women", men: "Men", unisex: "Women and men" })[g];

// Shoe sizes (EU). Women's, men's and shared styles have different ranges.
function sizesFor(gender) {
  const [from, to] =
    gender === "women" ? [36, 42] : gender === "men" ? [40, 46] : [37, 45];
  const list = [];
  for (let s = from; s <= to; s++) list.push(s);
  return list;
}

// ---------------------------------------------------------------------
// 4. FILL THE PAGE FROM CONFIG
//    data-bind="name"      -> text comes from CONFIG.name
//    data-href="whatsapp"  -> link opens a WhatsApp chat
// ---------------------------------------------------------------------
function applyConfig() {
  const values = {
    ...CONFIG,
    initial: CONFIG.name.trim().charAt(0).toUpperCase(),
  };
  $$("[data-bind]").forEach((node) => {
    const value = values[node.dataset.bind];
    if (value) node.textContent = value;
    // An empty setting (like the address) hides its line instead of leaving a gap.
    if (node.dataset.bind === "address") node.hidden = !value;
  });

  $$("[data-href]").forEach((node) => {
    const kind = node.dataset.href;
    if (kind === "whatsapp")
      node.href = whatsappLink(
        `Hello ${CONFIG.ownerName}, I'd like to ask about your shoes.`,
      );
    if (kind === "tel") node.href = "tel:+" + CONFIG.whatsapp;
    if (kind === "mailto:email") node.href = "mailto:" + CONFIG.email;
  });

  document.title = document.title.replaceAll("Amanda Shoes", CONFIG.name);
  $$("[data-year]").forEach(
    (node) => (node.textContent = new Date().getFullYear()),
  );
  $$("[data-sample-notice]").forEach(
    (node) => (node.hidden = !CONFIG.showSampleNotice),
  );
}

// ---------------------------------------------------------------------
// 5. HEADER: the phone menu
// ---------------------------------------------------------------------
function setupMenu() {
  const header = $("#site-header");
  const toggle = $("#menu-toggle");
  const nav = $("#primary-nav");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", () =>
    setMenu(!nav.classList.contains("is-open")),
  );
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 901px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });
}

// ---------------------------------------------------------------------
// 6. BASKET AND ORDERING
//    The basket is a list of { id, size, qty }. It is saved in the browser so it
//    survives moving between pages. It holds no personal details.
//    The drawer has three views: "basket", "checkout" (online order form) and "done".
// ---------------------------------------------------------------------
const BASKET_KEY = "amanda-shoes-basket";
let basket = [];
let view = "basket";
let notice = null; // a message shown above the checkout form
let lastFocus = null;

function loadBasket() {
  try {
    const saved = JSON.parse(localStorage.getItem(BASKET_KEY) || "[]");
    // Keep only real products with a valid size, and keep each quantity between 1 and 10.
    return saved
      .filter(
        (line) =>
          productById(line.id) &&
          sizesFor(productById(line.id).gender).includes(Number(line.size)),
      )
      .map((line) => ({
        id: line.id,
        size: Number(line.size),
        qty: Math.min(10, Math.max(1, Number(line.qty) || 1)),
      }));
  } catch (error) {
    return []; // storage blocked or corrupted: start with an empty basket
  }
}

function saveBasket() {
  try {
    localStorage.setItem(BASKET_KEY, JSON.stringify(basket));
  } catch (error) {
    /* private window: the basket still works until the page is closed */
  }
}

const lineKey = (line) => `${line.id}|${line.size}`;
const basketCount = () => basket.reduce((sum, line) => sum + line.qty, 0);
const basketTotal = () =>
  basket.reduce((sum, line) => sum + productById(line.id).price * line.qty, 0);
const describeLine = (line) => {
  const p = productById(line.id);
  return `${line.qty} x ${p.name}, size ${line.size} (${money(p.price)} each)`;
};

function orderMessage() {
  return [
    `Hello ${CONFIG.ownerName}, I'd like to order:`,
    "",
    ...basket.map(describeLine),
    "",
    `Total: ${money(basketTotal())}`,
    "",
    "Please confirm availability, the final price and delivery.",
  ].join("\n");
}

let toastTimer;
function toast(message) {
  const node = $("#toast");
  node.textContent = message;
  node.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove("is-visible"), 2400);
}

function addToBasket(id, size) {
  const line = basket.find((l) => l.id === id && l.size === size);
  if (line) line.qty = Math.min(10, line.qty + 1);
  else basket.push({ id, size, qty: 1 });
  saveBasket();
  view = "basket";
  renderBasket();
  const button = $(".basket-btn");
  button.classList.remove("bump");
  void button.offsetWidth; // restart the little bounce animation
  button.classList.add("bump");
  toast(`Added ${productById(id).name}, size ${size}`);
}

function changeQty(key, change) {
  const line = basket.find((l) => lineKey(l) === key);
  if (!line) return;
  line.qty = Math.min(10, line.qty + change);
  if (line.qty < 1) basket = basket.filter((l) => lineKey(l) !== key);
  saveBasket();
  renderBasket();
}

function removeLine(key) {
  basket = basket.filter((l) => lineKey(l) !== key);
  saveBasket();
  renderBasket();
}

function renderBasket() {
  $$("[data-basket-count]").forEach(
    (node) => (node.textContent = basketCount()),
  );
  const body = $("#basket-body");
  const foot = $("#basket-foot");
  body.replaceChildren();
  foot.replaceChildren();
  $("#basket-title").textContent =
    view === "checkout"
      ? "Order online"
      : view === "done"
        ? "Order sent"
        : "Your basket";

  if (view === "done") return renderDone(body, foot);
  if (!basket.length) {
    const empty = el("div", "drawer-empty");
    empty.append(el("p", "", "Your basket is empty."));
    const link = el("a", "btn btn-primary", "Browse the shoes");
    link.href = "shop.html";
    empty.append(link);
    body.append(empty);
    return;
  }
  if (view === "checkout") return renderCheckout(body, foot);

  basket.forEach((line) => {
    const p = productById(line.id);
    const key = lineKey(line);
    const row = el("div", "line-item");
    const img = document.createElement("img");
    img.src = "images/" + p.img;
    img.alt = "";
    img.width = 64;
    img.height = 80;

    const info = el("div");
    info.append(
      el("p", "line-name", p.name),
      el("p", "line-price", `Size ${line.size}, ${money(p.price)}`),
    );
    const qty = el("div", "qty");
    const minus = el("button", "", "−");
    minus.type = "button";
    minus.dataset.action = "minus";
    minus.dataset.key = key;
    minus.setAttribute("aria-label", `Remove one ${p.name}, size ${line.size}`);
    const plus = el("button", "", "+");
    plus.type = "button";
    plus.dataset.action = "plus";
    plus.dataset.key = key;
    plus.setAttribute(
      "aria-label",
      `Add one more ${p.name}, size ${line.size}`,
    );
    qty.append(minus, el("span", "", String(line.qty)), plus);
    info.append(qty);

    const remove = el("button", "remove", "Remove");
    remove.type = "button";
    remove.dataset.action = "remove";
    remove.dataset.key = key;
    remove.setAttribute(
      "aria-label",
      `Remove ${p.name}, size ${line.size}, from basket`,
    );

    row.append(img, info, remove);
    body.append(row);
  });

  const totalRow = el("div", "total-row");
  totalRow.append(
    el("span", "", "Total"),
    el("span", "", money(basketTotal())),
  );
  const note = el(
    "small",
    "",
    "Amanda confirms stock, the final price and the delivery cost with you before you pay.",
  );
  const whatsapp = el("a", "btn btn-primary btn-lg", "Order on WhatsApp");
  whatsapp.href = whatsappLink(orderMessage());
  whatsapp.target = "_blank";
  whatsapp.rel = "noopener noreferrer";
  const online = el("button", "btn btn-outline btn-lg", "Order online");
  online.type = "button";
  online.dataset.action = "checkout";
  const clear = el("button", "link-btn", "Empty basket");
  clear.type = "button";
  clear.dataset.action = "clear";
  foot.append(totalRow, note, whatsapp, online, clear);
}

// The online order form. It collects only what Amanda needs to confirm and deliver the order.
function renderCheckout(body, foot) {
  const form = el("form", "checkout");
  form.id = "order-form";
  form.noValidate = true;
  const summary = el("div", "order-summary");
  basket.forEach((line) => summary.append(el("div", "", describeLine(line))));
  summary.append(el("strong", "", `Total: ${money(basketTotal())}`));

  const fields = [
    ["name", "Your name", "text", "name"],
    ["phone", "Phone or WhatsApp number", "tel", "tel"],
  ];
  form.append(summary);
  if (notice) {
    const box = el("div", "form-result is-" + notice.kind);
    box.setAttribute("role", notice.kind === "error" ? "alert" : "status");
    box.append(el("h3", "", notice.title), el("p", "", notice.text));
    form.append(box);
  }
  fields.forEach(([name, label, type, auto]) => {
    const wrap = el("div", "field");
    wrap.dataset.field = name;
    const lab = el("label", "", label);
    lab.htmlFor = "o-" + name;
    const input = document.createElement("input");
    input.id = "o-" + name;
    input.name = name;
    input.type = type;
    input.autocomplete = auto;
    input.value = orderDraft[name] || "";
    input.setAttribute("aria-describedby", `o-${name}-error`);
    const err = el("p", "field-error");
    err.id = `o-${name}-error`;
    wrap.append(lab, input, err);
    form.append(wrap);
  });
  [
    ["address", "Delivery address (or write: I will collect)", "o-address"],
    ["note", "Anything else? (optional)", "o-note"],
  ].forEach(([name, label, id]) => {
    const wrap = el("div", "field");
    wrap.dataset.field = name;
    const lab = el("label", "", label);
    lab.htmlFor = id;
    const area = document.createElement("textarea");
    area.id = id;
    area.name = name;
    area.maxLength = 600;
    area.value = orderDraft[name] || "";
    area.setAttribute("aria-describedby", `${id}-error`);
    const err = el("p", "field-error");
    err.id = `${id}-error`;
    wrap.append(lab, area, err);
    form.append(wrap);
  });
  const hp = el("div", "hp");
  hp.setAttribute("aria-hidden", "true");
  const hpInput = document.createElement("input");
  hpInput.type = "text";
  hpInput.name = "company";
  hpInput.tabIndex = -1;
  hpInput.autocomplete = "off";
  hp.append(hpInput);
  form.append(hp);
  body.append(form);

  const send = el("button", "btn btn-primary btn-lg", "Send my order");
  send.type = "submit";
  send.setAttribute("form", "order-form");
  const back = el("button", "link-btn", "Back to basket");
  back.type = "button";
  back.dataset.action = "back";
  foot.append(
    el(
      "small",
      "",
      "No payment is taken here. Amanda contacts you to confirm and agree how to pay.",
    ),
    send,
    back,
  );

  setupOrderForm(form, send);
}

const orderRules = {
  name: (v) => (v.length >= 2 ? "" : "Enter your name."),
  phone: (v) =>
    v.replace(/\D/g, "").length >= 7
      ? ""
      : "Enter a phone number Amanda can call or message.",
  address: (v) =>
    v.length >= 4
      ? ""
      : "Enter your delivery address, or write: I will collect.",
};

// Remembers what the customer typed, because the drawer is redrawn after a notice or error.
let orderDraft = {};

function setupOrderForm(form, sendButton) {
  const valueOf = (name) => form.elements[name].value.trim();
  const saveDraft = () => {
    orderDraft = {
      name: valueOf("name"),
      phone: valueOf("phone"),
      address: valueOf("address"),
      note: valueOf("note"),
    };
  };
  function check(name) {
    const message = orderRules[name](valueOf(name));
    const box = $(`[data-field="${name}"]`, form);
    $(".field-error", box).textContent = message;
    if (message) form.elements[name].setAttribute("aria-invalid", "true");
    else form.elements[name].removeAttribute("aria-invalid");
    return !message;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    saveDraft();
    const invalid = Object.keys(orderRules).filter((name) => !check(name));
    if (invalid.length) {
      form.elements[invalid[0]].focus();
      return;
    }
    // A hidden field that only bots fill in: stop quietly, show no success.
    if (form.elements.company.value) return;

    // No endpoint yet: be honest. Nothing was sent.
    if (!CONFIG.orderEndpoint) {
      notice = {
        kind: "notice",
        title: "Online orders are not connected yet",
        text: "Your order was not sent. Please go back and use Order on WhatsApp.",
      };
      renderBasket();
      return;
    }

    sendButton.disabled = true;
    sendButton.textContent = "Sending";
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(CONFIG.orderEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: "New online order",
          type: "order",
          name: valueOf("name"),
          phone: valueOf("phone"),
          address: valueOf("address"),
          note: valueOf("note"),
          items: basket.map((l) => ({
            product: productById(l.id).name,
            size: l.size,
            quantity: l.qty,
            price: productById(l.id).price,
          })),
          total: basketTotal(),
          submittedAt: new Date().toISOString(),
        }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Server answered " + response.status);

      // Only now do we say it worked, and empty the basket.
      basket = [];
      saveBasket();
      orderDraft = {};
      notice = null;
      view = "done";
      renderBasket();
    } catch (error) {
      notice = {
        kind: "error",
        title: "Your order could not be sent",
        text: "Nothing was saved. Please check your connection and try again, or use Order on WhatsApp.",
      };
      renderBasket();
    } finally {
      clearTimeout(timeout);
    }
  });
}

function renderDone(body, foot) {
  const box = el("div", "form-result is-success");
  box.setAttribute("role", "status");
  box.append(
    el("h3", "", "Thank you, your order was sent"),
    el(
      "p",
      "",
      `${CONFIG.ownerName} will contact you soon to confirm stock, the final price and delivery.`,
    ),
  );
  body.append(box);
  const keep = el("button", "btn btn-primary btn-lg", "Keep shopping");
  keep.type = "button";
  keep.dataset.action = "close";
  foot.append(keep);
}

function setupBasket() {
  basket = loadBasket();

  // Build the drawer once and put it on every page.
  const overlay = el("div", "overlay");
  const drawer = document.createElement("aside");
  drawer.className = "drawer";
  drawer.id = "basket";
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "true");
  drawer.setAttribute("aria-labelledby", "basket-title");
  drawer.innerHTML =
    '<div class="drawer-head"><h2 id="basket-title">Your basket</h2>' +
    '<button class="icon-btn" type="button" data-close aria-label="Close basket">&times;</button></div>' +
    '<div class="drawer-body" id="basket-body"></div><div class="drawer-foot" id="basket-foot"></div>';
  const toastNode = el("div", "toast");
  toastNode.id = "toast";
  toastNode.setAttribute("role", "status");
  toastNode.setAttribute("aria-live", "polite");
  document.body.append(overlay, drawer, toastNode);

  function openDrawer() {
    lastFocus = document.activeElement;
    overlay.classList.add("is-open");
    drawer.classList.add("is-open");
    document.body.style.overflow = "hidden";
    $("[data-close]", drawer).focus();
  }
  function closeDrawer() {
    overlay.classList.remove("is-open");
    drawer.classList.remove("is-open");
    document.body.style.overflow = "";
    if (view === "done") view = "basket";
    notice = null;
    if (lastFocus) lastFocus.focus();
    renderBasket();
  }
  window.openBasket = openDrawer;

  $$("[data-open-basket]").forEach((button) =>
    button.addEventListener("click", openDrawer),
  );
  overlay.addEventListener("click", closeDrawer);
  $("[data-close]", drawer).addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (event) => {
    if (!drawer.classList.contains("is-open")) return;
    if (event.key === "Escape") closeDrawer();
    if (event.key === "Tab") {
      // Keep the Tab key inside the open drawer.
      const items = $$("button, a[href], input, textarea", drawer).filter(
        (n) => !n.disabled && n.tabIndex !== -1,
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // One click listener for every button inside the drawer (event delegation).
  drawer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const { action, key } = button.dataset;
    if (action === "close") return closeDrawer();
    if (action === "plus") changeQty(key, 1);
    if (action === "minus") changeQty(key, -1);
    if (action === "remove") removeLine(key);
    if (action === "clear") {
      basket = [];
      saveBasket();
      renderBasket();
    }
    if (action === "checkout") {
      view = "checkout";
      notice = null;
      renderBasket();
      $("#o-name").focus();
      return;
    }
    if (action === "back") {
      view = "basket";
      notice = null;
      renderBasket();
      return;
    }
    // Rebuilding the list loses focus, so put it back on the same button.
    const same = key
      ? $(`[data-action="${action}"][data-key="${key}"]`, drawer)
      : null;
    if (same) same.focus();
    else $("[data-close]", drawer).focus();
  });

  renderBasket();
}

// ---------------------------------------------------------------------
// 7. PRODUCT CARDS, HOME PAGE AND SHOP PAGE
// ---------------------------------------------------------------------
function productCard(p, index = 0) {
  const card = el("article", "card");
  card.style.setProperty("--i", Math.min(index, 8)); // each card appears a little after the one before it
  const imageBox = el("div", "card-img");
  const img = document.createElement("img");
  img.src = "images/" + p.img;
  img.alt = p.placeholder ? `${p.name} (drawing, photo coming soon)` : p.name;
  img.width = 640;
  img.height = 800;
  img.loading = "lazy";
  imageBox.append(img);
  if (p.placeholder)
    imageBox.append(el("span", "pill pill--soon", "Photo coming soon"));
  else if (p.tag)
    imageBox.append(
      el("span", p.tag === "New" ? "pill pill--new" : "pill", p.tag),
    );

  const select = document.createElement("select");
  select.id = "size-" + p.id;
  select.setAttribute("aria-label", `Size for ${p.name}`);
  select.append(new Option("Size", ""));
  sizesFor(p.gender).forEach((s) =>
    select.append(new Option(String(s), String(s))),
  );

  const hint = el("p", "size-hint");
  hint.setAttribute("role", "status");
  const add = el("button", "btn btn-primary btn-sm", "Add to basket");
  add.type = "button";
  add.setAttribute("aria-label", `Add ${p.name} to basket`);
  add.addEventListener("click", () => {
    if (!select.value) {
      // No size yet: shake the size box and say what is missing.
      hint.textContent = "Choose a size first.";
      select.classList.remove("shake");
      void select.offsetWidth;
      select.classList.add("shake");
      select.focus();
      return;
    }
    hint.textContent = "";
    addToBasket(p.id, Number(select.value));
    add.textContent = "Added";
    setTimeout(() => (add.textContent = "Add to basket"), 1400);
  });
  select.addEventListener("change", () => (hint.textContent = ""));

  const buy = el("div", "buy");
  buy.append(select, add);
  const foot = el("div", "card-foot");
  foot.append(el("span", "price", money(p.price)), buy, hint);

  const body = el("div", "card-body");
  body.append(
    el(
      "p",
      "card-cat",
      `${typeName(p.type)} for ${genderName(p.gender).toLowerCase()}`,
    ),
    el("h3", "", p.name),
    el("p", "card-note", p.note),
    foot,
  );
  card.append(imageBox, body);
  return card;
}

function setupHome() {
  const cats = $("#category-cards");
  const featured = $("#featured");
  if (!cats || !featured) return;

  const products = visibleProducts();
  TYPES.forEach((t) => {
    const count = products.filter((p) => p.type === t.id).length;
    // Only show a tile when the type has at least one real photo (not a drawing).
    if (!count || !products.some((p) => p.type === t.id && !p.placeholder))
      return;
    const item = el("li");
    const link = el("a", "cat");
    link.href = "shop.html?type=" + t.id;
    const img = document.createElement("img");
    img.src = "images/" + t.img;
    img.alt = "";
    img.width = 640;
    img.height = 800;
    img.loading = "lazy";
    const label = el("span", "cat-label");
    label.append(
      el("span", "cat-name", t.name),
      el("span", "cat-count", count === 1 ? "1 style" : `${count} styles`),
    );
    link.append(img, label);
    item.append(link);
    cats.append(item);
  });

  products
    .filter((p) => p.featured)
    .forEach((p, i) => featured.append(productCard(p, i)));
}

function setupReviews() {
  const section = $("#reviews");
  if (!section || !REVIEWS.length) return;
  const list = $("#review-list");
  REVIEWS.forEach((r) => {
    const item = el("li", "review");
    item.setAttribute("data-reveal", "");
    const stars = el(
      "p",
      "stars",
      "★".repeat(r.stars) + "☆".repeat(5 - r.stars),
    );
    stars.setAttribute("aria-label", `${r.stars} out of 5 stars`);
    const quote = el("blockquote", "", r.text);
    const who = el("p", "review-who");
    who.append(el("span", "", r.name));
    if (r.sample) who.append(el("span", "sample-tag", "Sample review"));
    item.append(stars, quote, who);
    list.append(item);
  });
  $("#review-note").hidden = !REVIEWS.some((r) => r.sample);
  section.hidden = false;
}

function setupShop() {
  const grid = $("#product-grid");
  if (!grid) return;
  const genderBox = $("#gender-chips");
  const typeBox = $("#type-chips");
  const search = $("#search");
  const sort = $("#sort");
  const count = $("#result-count");
  const empty = $("#empty");
  const products = visibleProducts();

  // The filters live in one object. render() redraws the grid from it.
  const state = { gender: "all", type: "all", q: "", sort: "featured" };
  const params = new URLSearchParams(location.search);
  if (TYPES.some((t) => t.id === params.get("type")))
    state.type = params.get("type");
  if (GENDERS.some((g) => g.id === params.get("for")))
    state.gender = params.get("for");

  function makeChips(box, items, key) {
    return items.map((item) => {
      const chip = el("button", "chip", item.name);
      chip.type = "button";
      chip.dataset.id = item.id;
      chip.addEventListener("click", () => {
        state[key] = item.id;
        render();
      });
      box.append(chip);
      return chip;
    });
  }
  const genderChips = makeChips(genderBox, GENDERS, "gender");
  const usedTypes = TYPES.filter((t) => products.some((p) => p.type === t.id));
  const typeChips = makeChips(
    typeBox,
    [{ id: "all", name: "All types" }, ...usedTypes],
    "type",
  );

  function render() {
    genderChips.forEach((c) =>
      c.setAttribute("aria-pressed", String(c.dataset.id === state.gender)),
    );
    typeChips.forEach((c) =>
      c.setAttribute("aria-pressed", String(c.dataset.id === state.type)),
    );
    const query = state.q.trim().toLowerCase();
    let list = products.filter((p) => {
      const forGender =
        state.gender === "all" ||
        p.gender === state.gender ||
        p.gender === "unisex";
      const ofType = state.type === "all" || p.type === state.type;
      const matches =
        !query ||
        `${p.name} ${typeName(p.type)} ${p.note}`.toLowerCase().includes(query);
      return forGender && ofType && matches;
    });
    if (state.sort === "low")
      list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === "high")
      list = [...list].sort((a, b) => b.price - a.price);

    grid.replaceChildren(...list.map((p, i) => productCard(p, i)));
    empty.hidden = list.length > 0;
    count.textContent = list.length
      ? `Showing ${list.length} of ${products.length} styles`
      : "No styles found";
  }

  search.addEventListener("input", () => {
    state.q = search.value;
    render();
  });
  sort.addEventListener("change", () => {
    state.sort = sort.value;
    render();
  });
  $("#clear-filters").addEventListener("click", () => {
    state.gender = "all";
    state.type = "all";
    state.q = "";
    search.value = "";
    render();
    search.focus();
  });

  render();
}

// ---------------------------------------------------------------------
// 8. CONTACT PAGE: map and message form
// ---------------------------------------------------------------------
const rules = {
  name: (value) => (value.length >= 2 ? "" : "Enter your name."),
  phone: (value) =>
    value.replace(/\D/g, "").length >= 7
      ? ""
      : "Enter a phone number Amanda can call or message.",
  message: (value) =>
    value.length >= 10 ? "" : "Write a short message (at least 10 characters).",
};

function setupContact() {
  const form = $("#contact-form");
  if (!form) return;

  const mapBox = $("#map");
  if (CONFIG.mapQuery) {
    const frame = document.createElement("iframe");
    frame.title = "Map showing where Amanda is based";
    frame.loading = "lazy";
    frame.referrerPolicy = "no-referrer-when-downgrade";
    frame.src = `https://maps.google.com/maps?q=${encodeURIComponent(CONFIG.mapQuery)}&output=embed`;
    mapBox.append(frame);
    $("#directions").href =
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapQuery)}`;
  }

  const result = $("#contact-result");
  const button = $(".submit", form);
  const label = $(".btn-label", button);
  const touched = new Set();
  const valueOf = (name) => form.elements[name].value.trim();

  function validateField(name) {
    const message = rules[name](valueOf(name));
    const box = $(`[data-field="${name}"]`, form);
    $(".field-error", box).textContent = message;
    box.classList.toggle("is-invalid", Boolean(message));
    const control = form.elements[name];
    if (message) control.setAttribute("aria-invalid", "true");
    else control.removeAttribute("aria-invalid");
    return !message;
  }

  // Check a field after the visitor leaves it, then keep checking as they type.
  form.addEventListener("focusout", (event) => {
    const name = event.target.name;
    if (rules[name]) {
      touched.add(name);
      validateField(name);
    }
  });
  form.addEventListener("input", (event) => {
    const name = event.target.name;
    if (rules[name] && touched.has(name)) validateField(name);
  });

  function show(kind, title, paragraphs, extra) {
    result.className = "form-result is-" + kind;
    result.setAttribute("role", kind === "error" ? "alert" : "status");
    result.replaceChildren(el("h3", "", title));
    paragraphs.forEach((text) => result.append(el("p", "", text)));
    if (extra) result.append(extra);
    result.hidden = false;
    result.focus();
  }

  function setLoading(isLoading) {
    form.classList.toggle("is-loading", isLoading);
    button.disabled = isLoading;
    button.setAttribute("aria-busy", String(isLoading));
    label.textContent = isLoading ? "Sending" : "Send message";
  }

  function whatsappButton() {
    const link = el("a", "btn btn-primary", "Chat on WhatsApp");
    link.href = whatsappLink(`Hello ${CONFIG.ownerName}, I have a question.`);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    result.hidden = true;

    const names = Object.keys(rules);
    names.forEach((name) => touched.add(name));
    const invalid = names.filter((name) => !validateField(name));
    if (invalid.length) {
      form.elements[invalid[0]].focus();
      return;
    }

    // A hidden field that only bots fill in: stop quietly, show no success.
    if (form.elements.company.value) return;

    // No endpoint yet: be honest. Nothing was sent.
    if (!CONFIG.contactEndpoint) {
      show(
        "notice",
        "This form is not connected yet",
        [
          "Your message was not sent. No email service is set up on this page yet.",
          "Please use WhatsApp instead.",
        ],
        whatsappButton(),
      );
      return;
    }

    setLoading(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(CONFIG.contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: "New message from the website",
          type: "contact_message",
          name: valueOf("name"),
          phone: valueOf("phone"),
          message: valueOf("message"),
          submittedAt: new Date().toISOString(),
        }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Server answered " + response.status);

      // Only now do we say it worked.
      form.reset();
      touched.clear();
      names.forEach((name) => {
        const box = $(`[data-field="${name}"]`, form);
        box.classList.remove("is-invalid");
        $(".field-error", box).textContent = "";
      });
      show("success", "Message received", [
        `Thank you. ${CONFIG.ownerName} will reply as soon as she can.`,
      ]);
    } catch (error) {
      show(
        "error",
        "Your message could not be sent",
        [
          "Something went wrong and nothing was saved. Please check your connection and try again, or use WhatsApp.",
        ],
        whatsappButton(),
      );
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  });
}

// ---------------------------------------------------------------------
// 9. SCROLL REVEAL: sections fade in once as they come into view
// ---------------------------------------------------------------------
function setupReveals() {
  const items = $$("[data-reveal]");
  // Items that sit next to each other appear one after the other.
  items.forEach((item) => {
    const siblings = Array.from(item.parentElement.children).filter((c) =>
      c.hasAttribute("data-reveal"),
    );
    item.style.setProperty("--d", siblings.indexOf(item));
  });
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // reveal once, then stop watching
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  items.forEach((item) => observer.observe(item));
}

// ---------------------------------------------------------------------
// 10. START
//     Each part starts on its own. If one fails, the others still run,
//     and the error appears in the browser console (F12).
//     setupReveals runs last, after the cards and reviews have been created.
// ---------------------------------------------------------------------
[
  applyConfig,
  setupMenu,
  setupBasket,
  setupHome,
  setupReviews,
  setupShop,
  setupContact,
  setupReveals,
].forEach((start) => {
  try {
    start();
  } catch (error) {
    console.error(`${start.name} failed:`, error);
  }
});

// Tell the page the script is running. If this never happens, a small script in the
// head of each page shows a warning.
document.documentElement.setAttribute("data-ready", "");
