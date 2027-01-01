// =========================================================
// 1. PRODUCT CATALOG DATA & SVG ARTWORK MODULE
// =========================================================
const PRODUCTS = [
  {
    id: 1,
    name: "Velocity Carbon Pro Runner",
    brand: "Apex Pro",
    category: "Running",
    price: 189.0,
    oldPrice: 220.0,
    rating: 4.9,
    reviewsCount: 142,
    stock: 14,
    isFlash: true,
    sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
    colors: ["Blaze Orange", "Carbon Black"],
    description: "Dual-density nitrogen foam midsole paired with a full-length carbon fiber propulsion plate for race-day speed.",
    specs: ["Weight: 198g", "8mm Heel-to-Toe Drop", "Engineered Monofilament Mesh"],
    art: "shoe",
    accent: "#ff4d00"
  },
  {
    id: 2,
    name: "TrailBlaze GTX Grip Shoe",
    brand: "SummitX",
    category: "Running",
    price: 155.0,
    oldPrice: null,
    rating: 4.7,
    reviewsCount: 89,
    stock: 9,
    isFlash: false,
    sizes: ["US 8", "US 9", "US 10", "US 11"],
    colors: ["Forest Slate", "Obsidian"],
    description: "Waterproof breathable membrane with 5mm Vibram-inspired lugs built for technical alpine terrain.",
    specs: ["Waterproof Lining", "Rock-Guard Forefoot Plate", "Weight: 285g"],
    art: "shoe",
    accent: "#0ea5e9"
  },
  {
    id: 3,
    name: "IronCore Adjustable Dumbbell (50 lb)",
    brand: "IronCore",
    category: "Training",
    price: 249.0,
    oldPrice: 299.0,
    rating: 4.8,
    reviewsCount: 215,
    stock: 6,
    isFlash: true,
    sizes: ["Single 50 lb", "Pair (100 lb)"],
    colors: ["Matte Black"],
    description: "One-hand dial selector switches seamlessly from 10 lb to 50 lb in 5 lb increments with knurled steel grip.",
    specs: ["Cast Iron Plates", "Anti-Roll Cradle Included", "Compact Footprint"],
    art: "dumbbell",
    accent: "#334155"
  },
  {
    id: 4,
    name: "Apex Pro Kettlebell Competition",
    brand: "IronCore",
    category: "Training",
    price: 74.0,
    oldPrice: null,
    rating: 4.6,
    reviewsCount: 64,
    stock: 22,
    isFlash: false,
    sizes: ["12 kg", "16 kg", "20 kg", "24 kg"],
    colors: ["Steel Blue", "Crimson"],
    description: "Precision-cast single-piece steel kettlebell with flat machined base and ergonomic grip window.",
    specs: ["Powder-Coated Finish", "Color-Coded Weight Band", "Zero-Seam Handle"],
    art: "kettlebell",
    accent: "#2563eb"
  },
  {
    id: 5,
    name: "CourtKing Official Composite Basketball",
    brand: "Veloce",
    category: "Basketball",
    price: 68.0,
    oldPrice: 85.0,
    rating: 4.9,
    reviewsCount: 178,
    stock: 19,
    isFlash: true,
    sizes: ["Size 7 (29.5\")", "Size 6 (28.5\")"],
    colors: ["Classic Tan"],
    description: "Microfiber composite leather cover engineered for elite indoor/outdoor tack and consistent true bounce.",
    specs: ["Deep Channel Grip", "Butyl Air-Lock Bladder", "Official Pro Weight"],
    art: "ball",
    accent: "#d97706"
  },
  {
    id: 6,
    name: "AeroFly High-Top Court Sneakers",
    brand: "Veloce",
    category: "Basketball",
    price: 165.0,
    oldPrice: null,
    rating: 4.5,
    reviewsCount: 53,
    stock: 0,
    isFlash: false,
    sizes: ["US 9", "US 10", "US 11", "US 12"],
    colors: ["Court White", "Midnight"],
    description: "Lateral stability outrigger and herringbone multidirectional traction pattern for explosive cuts.",
    specs: ["Ankle Lockdown Collar", "Zoom Cushion Pod", "Reinforced Toe Cap"],
    art: "shoe",
    accent: "#7c3aed"
  },
  {
    id: 7,
    name: "SummitX 28L Hydration Trail Pack",
    brand: "SummitX",
    category: "Outdoor",
    price: 129.0,
    oldPrice: 150.0,
    rating: 4.7,
    reviewsCount: 94,
    stock: 11,
    isFlash: true,
    sizes: ["28L One Size"],
    colors: ["Alpine Teal", "Charcoal"],
    description: "Ripstop nylon backcountry pack featuring a 2L insulated hydration sleeve and breathable trampoline back panel.",
    specs: ["210D Ripstop Nylon", "Trekking Pole Loops", "Rain Cover Included"],
    art: "pack",
    accent: "#0d9488"
  },
  {
    id: 8,
    name: "ThermoFlask Titanium 32oz Bottle",
    brand: "SummitX",
    category: "Outdoor",
    price: 42.0,
    oldPrice: null,
    rating: 4.8,
    reviewsCount: 310,
    stock: 40,
    isFlash: false,
    sizes: ["32 oz", "40 oz"],
    colors: ["Brushed Titanium", "Slate"],
    description: "Double-wall vacuum insulation keeps beverages ice cold for 24 hours or steaming hot for 12 hours.",
    specs: ["BPA-Free Leakproof Cap", "Wide Mouth Ice Access", "Sweat-Free Coat"],
    art: "bottle",
    accent: "#475569"
  },
  {
    id: 9,
    name: "AeroDry Pro Compression Tee",
    brand: "Apex Pro",
    category: "Apparel",
    price: 48.0,
    oldPrice: 60.0,
    rating: 4.6,
    reviewsCount: 128,
    stock: 30,
    isFlash: false,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Jet Black", "Electric Blue"],
    description: "4-way stretch moisture-wicking fabric with flatlock chafe-free seams and laser-cut underarm ventilation.",
    specs: ["84% Recycled Poly / 16% Elastane", "UPF 50+ Protection", "Anti-Odor Silver Ion"],
    art: "apparel",
    accent: "#0284c7"
  },
  {
    id: 10,
    name: "Apex Tech 7\" 2-in-1 Training Shorts",
    brand: "Apex Pro",
    category: "Apparel",
    price: 58.0,
    oldPrice: null,
    rating: 4.8,
    reviewsCount: 107,
    stock: 18,
    isFlash: false,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Graphite", "Olive"],
    description: "Lightweight woven outer shell with supportive compression liner and bounce-free zippered phone pocket.",
    specs: ["7-Inch Inseam", "Internal Drawcord", "Zippered Valuables Pocket"],
    art: "apparel",
    accent: "#16a34a"
  },
  {
    id: 11,
    name: "Veloce Percussion Massage Gun",
    brand: "Veloce",
    category: "Training",
    price: 139.0,
    oldPrice: 179.0,
    rating: 4.9,
    reviewsCount: 201,
    stock: 12,
    isFlash: true,
    sizes: ["Pro Kit (6 Heads)"],
    colors: ["Matte Graphite"],
    description: "Brushless quiet-glide motor delivers up to 3,200 RPM deep tissue recovery with 5-hour battery life.",
    specs: ["5 Speed Levels", "USB-C Fast Charging", "Hard-Shell Travel Case"],
    art: "recovery",
    accent: "#dc2626"
  },
  {
    id: 12,
    name: "Apex Insulated Windbreaker Jacket",
    brand: "Apex Pro",
    category: "Apparel",
    price: 115.0,
    oldPrice: 140.0,
    rating: 4.4,
    reviewsCount: 41,
    stock: 8,
    isFlash: false,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blaze Orange", "Black"],
    description: "Packable DWR-coated running shell with 360-degree reflective trim for dawn and dusk sessions.",
    specs: ["Wind & Water Resistant", "Packs Into Chest Pocket", "360° Reflective"],
    art: "apparel",
    accent: "#ea580c"
  }
];

const PROMO_CODES = {
  APEX20: { type: "percent", value: 0.2, label: "20% Off" },
  FREESHIP: { type: "shipping", value: 0, label: "Free Shipping" }
};

function getProductSVG(art, color = "#ff4d00", size = 120) {
  const shapes = {
    shoe: `<path d="M18 82 C30 68, 52 70, 68 48 L84 40 C94 56, 110 62, 134 68 C142 71, 142 84, 132 88 L24 92 C14 92, 12 86, 18 82 Z" fill="${color}"/><rect x="18" y="88" width="118" height="8" rx="4" fill="#1e293b"/>`,
    dumbbell: `<rect x="26" y="64" width="108" height="12" rx="4" fill="#64748b"/><rect x="18" y="42" width="18" height="56" rx="4" fill="${color}"/><rect x="38" y="48" width="12" height="44" rx="3" fill="#1e293b"/><rect x="124" y="42" width="18" height="56" rx="4" fill="${color}"/><rect x="110" y="48" width="12" height="44" rx="3" fill="#1e293b"/>`,
    kettlebell: `<path d="M58 52 C58 30, 102 30, 102 52" fill="none" stroke="#1e293b" stroke-width="10" stroke-linecap="round"/><circle cx="80" cy="84" r="34" fill="${color}"/><rect x="60" y="110" width="40" height="8" rx="3" fill="#1e293b"/>`,
    ball: `<circle cx="80" cy="72" r="42" fill="${color}"/><path d="M38 72 H122 M80 30 V114 M48 44 Q80 72 48 100 M112 44 Q80 72 112 100" fill="none" stroke="#1e293b" stroke-width="3"/>`,
    pack: `<rect x="46" y="34" width="68" height="82" rx="18" fill="${color}"/><rect x="56" y="62" width="48" height="36" rx="8" fill="#1e293b" opacity="0.25"/><path d="M64 34 C64 20, 96 20, 96 34" fill="none" stroke="#1e293b" stroke-width="6"/>`,
    bottle: `<rect x="58" y="38" width="44" height="78" rx="10" fill="${color}"/><rect x="66" y="24" width="28" height="14" rx="4" fill="#1e293b"/><rect x="58" y="62" width="44" height="14" fill="#fff" opacity="0.25"/>`,
    apparel: `<path d="M50 32 L66 28 Q80 40 94 28 L110 32 L128 54 L112 66 L104 56 V112 H56 V56 L48 66 L32 54 Z" fill="${color}"/>`,
    recovery: `<rect x="52" y="36" width="56" height="24" rx="8" fill="${color}"/><rect x="68" y="58" width="20" height="52" rx="6" fill="#1e293b"/><circle cx="42" cy="48" r="10" fill="#1e293b"/>`
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 160 140" aria-hidden="true">${shapes[art] || shapes.apparel}</svg>`;
}

// =========================================================
// 2. APPLICATION STATE & STORAGE MODULE
// =========================================================
const STORAGE_KEY = "apex_athletics_store_v1";

const defaultState = {
  cart: [],
  wishlist: [],
  orders: [],
  reviews: {
    1: [{ author: "Jordan M.", rating: 5, comment: "Dropped 4 minutes off my half-marathon PB. Insane bounce!", date: "2025-02-10" }],
    3: [{ author: "Elena R.", rating: 5, comment: "Smooth weight dial and saves so much apartment space.", date: "2025-02-14" }]
  },
  user: null,
  promoCode: null,
  filters: {
    category: "all",
    search: "",
    maxPrice: 300,
    brands: [],
    inStockOnly: false,
    topRatedOnly: false,
    flashOnly: false,
    sort: "featured"
  }
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return structuredClone(defaultState);
    return {
      ...structuredClone(defaultState),
      ...saved,
      filters: { ...defaultState.filters }
    };
  } catch {
    return structuredClone(defaultState);
  }
}

let state = loadState();

function saveState() {
  const toPersist = {
    cart: state.cart,
    wishlist: state.wishlist,
    orders: state.orders,
    reviews: state.reviews,
    user: state.user,
    promoCode: state.promoCode
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
}

// =========================================================
// 3. UI HELPERS (FORMATTERS, TOAST, MODALS, DRAWERS)
// =========================================================
const fmt = (n) => `$${Number(n).toFixed(2)}`;

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

const backdrop = document.getElementById("backdrop");

function openPanel(id) {
  closeAllPanels();
  backdrop.classList.add("open");
  document.getElementById(id).classList.add("open");
}

function closeAllPanels() {
  backdrop.classList.remove("open");
  document.querySelectorAll(".drawer.open, .modal.open").forEach((el) => el.classList.remove("open"));
}

backdrop.addEventListener("click", closeAllPanels);
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", closeAllPanels);
});

// =========================================================
// 4. CATALOG FILTERING, SORTING & RENDERING MODULE
// =========================================================
function getFilteredProducts() {
  const f = state.filters;
  let list = PRODUCTS.filter((p) => {
    if (f.category !== "all" && p.category !== f.category) return false;
    if (f.flashOnly && !p.isFlash) return false;
    if (p.price > f.maxPrice) return false;
    if (f.brands.length && !f.brands.includes(p.brand)) return false;
    if (f.inStockOnly && p.stock === 0) return false;
    if (f.topRatedOnly && p.rating < 4.5) return false;
    if (f.search) {
      const q = f.search.toLowerCase();
      const hay = `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (f.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (f.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (f.sort === "rating") list.sort((a, b) => b.rating - a.rating);

  return list;
}

function renderCatalog() {
  const grid = document.getElementById("productGrid");
  const list = getFilteredProducts();
  document.getElementById("resultsCount").textContent =
    `Showing ${list.length} product${list.length === 1 ? "" : "s"}${state.filters.flashOnly ? " (Flash Deals)" : ""}`;

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <h3>No gear matched your filters</h3>
      <p>Try resetting filters or searching another sport.</p>
    </div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const inWish = state.wishlist.includes(p.id);
      const out = p.stock === 0;
      return `
      <article class="product-card">
        <div class="product-media" data-view="${p.id}">
          ${p.isFlash ? `<span class="product-tag sale">FLASH DEAL</span>` : `<span class="product-tag">${p.category}</span>`}
          <button class="wishlist-toggle ${inWish ? "active" : ""}" data-wish="${p.id}" title="Save to Wishlist" aria-label="Save to Wishlist">
            ${inWish ? "&#9829;" : "&#9825;"}
          </button>
          ${getProductSVG(p.art, p.accent, 130)}
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span>${p.brand}</span>
            <span>${p.category}</span>
          </div>
          <h3 class="product-title" data-view="${p.id}">${p.name}</h3>
          <div class="product-rating">
            &#9733; ${p.rating.toFixed(1)} <span>(${p.reviewsCount})</span>
          </div>
          <div class="product-price-row">
            <span class="price-current">${fmt(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${fmt(p.oldPrice)}</span>` : ""}
            <span class="stock-badge ${out ? "out" : ""}">${out ? "Sold Out" : `${p.stock} left`}</span>
          </div>
          <div class="card-actions">
            <button class="btn btn-primary" data-add="${p.id}" ${out ? "disabled" : ""}>
              ${out ? "Out of Stock" : "Add to Cart"}
            </button>
            <button class="btn btn-quick" data-view="${p.id}">Details</button>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

// Catalog click delegation
document.getElementById("productGrid").addEventListener("click", (e) => {
  const wishBtn = e.target.closest("[data-wish]");
  if (wishBtn) {
    toggleWishlist(Number(wishBtn.dataset.wish));
    return;
  }
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    const p = PRODUCTS.find((item) => item.id === Number(addBtn.dataset.add));
    if (p) addToCart(p.id, p.sizes[0], p.colors[0], 1);
    return;
  }
  const viewTrigger = e.target.closest("[data-view]");
  if (viewTrigger) {
    openProductModal(Number(viewTrigger.dataset.view));
  }
});

// =========================================================
// 5. PRODUCT DETAIL MODAL & CUSTOMER REVIEWS MODULE
// =========================================================
function openProductModal(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;

  let selectedSize = p.sizes[0];
  let selectedColor = p.colors[0];

  const renderModal = () => {
    const productReviews = state.reviews[p.id] || [];
    const body = document.getElementById("productModalBody");

    body.innerHTML = `
      <div class="product-detail-grid">
        <div class="detail-visual">
          ${getProductSVG(p.art, p.accent, 210)}
        </div>
        <div>
          <span style="color:var(--primary);font-weight:700;font-size:0.8rem">${p.brand} &bull; ${p.category}</span>
          <h2 style="margin:6px 0">${p.name}</h2>
          <div class="product-rating">&#9733; ${p.rating.toFixed(1)} <span>(${p.reviewsCount + productReviews.length} reviews)</span></div>
          <div class="product-price-row" style="margin:12px 0">
            <span class="price-current" style="font-size:1.5rem">${fmt(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${fmt(p.oldPrice)}</span>` : ""}
          </div>
          <p style="color:var(--text-muted);font-size:0.92rem;margin-bottom:14px">${p.description}</p>
          <ul style="padding-left:18px;font-size:0.86rem;margin-bottom:16px">
            ${p.specs.map((s) => `<li>${s}</li>`).join("")}
          </ul>

          <div class="variant-group">
            <strong style="font-size:0.85rem">Select Size / Option:</strong>
            <div class="variant-pills">
              ${p.sizes.map((s) => `<button class="pill-btn ${s === selectedSize ? "active" : ""}" data-pick-size="${s}">${s}</button>`).join("")}
            </div>
          </div>

          <div class="variant-group">
            <strong style="font-size:0.85rem">Color:</strong>
            <div class="variant-pills">
              ${p.colors.map((c) => `<button class="pill-btn ${c === selectedColor ? "active" : ""}" data-pick-color="${c}">${c}</button>`).join("")}
            </div>
          </div>

          <div class="btn-row" style="margin-top:18px">
            <button class="btn btn-primary" id="modalAddBtn" ${p.stock === 0 ? "disabled" : ""}>
              ${p.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
            <button class="btn btn-outline" id="modalWishBtn">
              ${state.wishlist.includes(p.id) ? "Saved in Wishlist" : "Add to Wishlist"}
            </button>
          </div>
        </div>
      </div>

      <div class="reviews-box">
        <h4>Verified Athlete Reviews (${productReviews.length})</h4>
        <div style="margin:12px 0">
          ${productReviews.length
            ? productReviews.map((r) => `
              <div class="review-item">
                <strong>${r.author}</strong> &bull; <span style="color:#f59e0b">${"&#9733;".repeat(r.rating)}</span>
                <small style="float:right;color:var(--text-muted)">${r.date}</small>
                <p style="margin-top:4px">${r.comment}</p>
              </div>`).join("")
            : `<p style="color:var(--text-muted);font-size:0.88rem">No written reviews yet. Be the first to review!</p>`}
        </div>
        <form id="reviewForm" class="form-grid" style="margin-top:14px">
          <div class="form-group">
            <input type="text" id="revAuthor" placeholder="Your Name" required />
          </div>
          <div class="form-group">
            <select id="revRating">
              <option value="5">5 Stars - Elite</option>
              <option value="4">4 Stars - Great</option>
              <option value="3">3 Stars - Solid</option>
            </select>
          </div>
          <div class="form-group full">
            <input type="text" id="revComment" placeholder="Share how this gear performed..." required />
          </div>
          <div class="form-group full">
            <button type="submit" class="btn btn-sm">Submit Review</button>
          </div>
        </form>
      </div>
    `;

    body.querySelectorAll("[data-pick-size]").forEach((b) => {
      b.onclick = () => { selectedSize = b.dataset.pickSize; renderModal(); };
    });
    body.querySelectorAll("[data-pick-color]").forEach((b) => {
      b.onclick = () => { selectedColor = b.dataset.pickColor; renderModal(); };
    });
    body.querySelector("#modalAddBtn").onclick = () => {
      addToCart(p.id, selectedSize, selectedColor, 1);
      openPanel("cartDrawer");
    };
    body.querySelector("#modalWishBtn").onclick = () => {
      toggleWishlist(p.id);
      renderModal();
    };
    body.querySelector("#reviewForm").onsubmit = (ev) => {
      ev.preventDefault();
      const review = {
        author: body.querySelector("#revAuthor").value.trim(),
        rating: Number(body.querySelector("#revRating").value),
        comment: body.querySelector("#revComment").value.trim(),
        date: new Date().toISOString().slice(0, 10)
      };
      state.reviews[p.id] = [review, ...(state.reviews[p.id] || [])];
      saveState();
      showToast("Review published!");
      renderModal();
    };
  };

  renderModal();
  openPanel("productModal");
}

// =========================================================
// 6. SHOPPING CART, PROMO CODE & WISHLIST MODULE
// =========================================================
function addToCart(productId, size, color, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || product.stock === 0) return;

  const existing = state.cart.find(
    (item) => item.id === productId && item.size === size && item.color === color
  );
  if (existing) {
    existing.qty = Math.min(product.stock, existing.qty + qty);
  } else {
    state.cart.push({ id: productId, size, color, qty });
  }
  saveState();
  renderCart();
  showToast(`Added ${product.name} to cart`);
}

function updateCartQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  const product = PRODUCTS.find((p) => p.id === item.id);
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  } else if (product && item.qty > product.stock) {
    item.qty = product.stock;
    showToast(`Max available stock (${product.stock}) reached`);
  }
  saveState();
  renderCart();
}

function calculateCartTotals(deliveryMethod = "standard") {
  const subtotal = state.cart.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  let discount = 0;
  const promo = state.promoCode ? PROMO_CODES[state.promoCode] : null;
  if (promo && promo.type === "percent") {
    discount = subtotal * promo.value;
  }

  let shipping = 0;
  if (subtotal > 0) {
    if (deliveryMethod === "express") {
      shipping = 24;
    } else if (subtotal >= 120 || (promo && promo.type === "shipping")) {
      shipping = 0;
    } else {
      shipping = 12;
    }
  }

  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * 0.08;
  const total = taxable + shipping + tax;

  return { subtotal, discount, shipping, tax, total, promo };
}

function renderCart() {
  const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("cartCount").textContent = totalItems;
  document.getElementById("drawerCartCount").textContent = totalItems;

  const container = document.getElementById("cartItemsContainer");
  if (!state.cart.length) {
    container.innerHTML = `<div class="empty-state">
      <p>Your gear bag is empty.</p>
      <small>Explore running, training, or outdoor essentials to start.</small>
    </div>`;
  } else {
    container.innerHTML = state.cart
      .map((item, idx) => {
        const p = PRODUCTS.find((x) => x.id === item.id);
        if (!p) return "";
        return `
        <div class="cart-item">
          <div class="cart-thumb">${getProductSVG(p.art, p.accent, 52)}</div>
          <div>
            <strong style="font-size:0.9rem">${p.name}</strong>
            <div style="font-size:0.78rem;color:var(--text-muted)">${item.size} &bull; ${item.color}</div>
            <div class="qty-controls">
              <button data-qty="${idx}" data-delta="-1" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button data-qty="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div style="text-align:right">
            <strong>${fmt(p.price * item.qty)}</strong>
            <div><button class="text-btn" data-remove="${idx}" style="color:var(--danger);font-size:0.78rem">Remove</button></div>
          </div>
        </div>`;
      })
      .join("");
  }

  const { subtotal, discount, shipping, tax, total, promo } = calculateCartTotals();

  // Free shipping progress bar ($120 threshold)
  const threshold = 120;
  const pct = Math.min(100, (subtotal / threshold) * 100);
  document.getElementById("shippingProgressFill").style.width = `${pct}%`;
  document.getElementById("shippingProgressText").textContent =
    subtotal >= threshold
      ? "You unlocked FREE Express Shipping!"
      : `Add ${fmt(threshold - subtotal)} more for FREE Express Shipping`;

  document.getElementById("cartSubtotal").textContent = fmt(subtotal);
  document.getElementById("cartShipping").textContent = shipping === 0 && subtotal > 0 ? "FREE" : fmt(shipping);
  document.getElementById("cartTax").textContent = fmt(tax);
  document.getElementById("cartTotal").textContent = fmt(total);

  const discountRow = document.getElementById("discountRow");
  if (discount > 0 && promo) {
    discountRow.hidden = false;
    document.getElementById("appliedCodeLabel").textContent = state.promoCode;
    document.getElementById("cartDiscount").textContent = `-${fmt(discount)}`;
  } else {
    discountRow.hidden = true;
  }
}

document.getElementById("cartItemsContainer").addEventListener("click", (e) => {
  const qtyBtn = e.target.closest("[data-qty]");
  if (qtyBtn) {
    updateCartQty(Number(qtyBtn.dataset.qty), Number(qtyBtn.dataset.delta));
    return;
  }
  const remBtn = e.target.closest("[data-remove]");
  if (remBtn) {
    state.cart.splice(Number(remBtn.dataset.remove), 1);
    saveState();
    renderCart();
  }
});

document.getElementById("promoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  const msg = document.getElementById("promoMessage");
  if (PROMO_CODES[code]) {
    state.promoCode = code;
    saveState();
    renderCart();
    msg.style.color = "var(--success)";
    msg.textContent = `Code ${code} applied (${PROMO_CODES[code].label})`;
  } else {
    msg.style.color = "var(--danger)";
    msg.textContent = "Invalid code. Try APEX20 or FREESHIP.";
  }
});

// Wishlist
function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast("Removed from wishlist");
  } else {
    state.wishlist.push(productId);
    showToast("Saved to wishlist");
  }
  saveState();
  renderWishlist();
  renderCatalog();
}

function renderWishlist() {
  document.getElementById("wishlistCount").textContent = state.wishlist.length;
  const container = document.getElementById("wishlistContainer");
  if (!state.wishlist.length) {
    container.innerHTML = `<div class="empty-state"><p>No saved items yet.</p></div>`;
    return;
  }
  container.innerHTML = state.wishlist
    .map((id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      if (!p) return "";
      return `
      <div class="cart-item">
        <div class="cart-thumb">${getProductSVG(p.art, p.accent, 52)}</div>
        <div>
          <strong style="font-size:0.9rem">${p.name}</strong>
          <div style="font-size:0.85rem;color:var(--text-muted)">${fmt(p.price)}</div>
          <button class="text-btn" data-wish-move="${p.id}">Move to Cart</button>
        </div>
        <button class="text-btn" data-wish-del="${p.id}" style="color:var(--danger)">Remove</button>
      </div>`;
    })
    .join("");
}

document.getElementById("wishlistContainer").addEventListener("click", (e) => {
  const move = e.target.closest("[data-wish-move]");
  if (move) {
    const id = Number(move.dataset.wishMove);
    const p = PRODUCTS.find((x) => x.id === id);
    if (p) {
      addToCart(p.id, p.sizes[0], p.colors[0], 1);
      toggleWishlist(id);
      openPanel("cartDrawer");
    }
    return;
  }
  const del = e.target.closest("[data-wish-del]");
  if (del) toggleWishlist(Number(del.dataset.wishDel));
});

// =========================================================
// 7. MULTI-STEP CHECKOUT MODULE
// =========================================================
let checkoutDraft = {};

function showCheckoutStep(step) {
  [1, 2, 3].forEach((n) => {
    document.getElementById(`checkoutStep${n}`).hidden = n !== step;
    document.getElementById(`stepPill${n}`).classList.toggle("active", n <= step);
  });
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!state.cart.length) {
    showToast("Add items to your cart before checking out.");
    return;
  }
  if (state.user) {
    document.getElementById("shipName").value = state.user.name || "";
    document.getElementById("shipEmail").value = state.user.email || "";
  }
  showCheckoutStep(1);
  openPanel("checkoutModal");
});

document.getElementById("checkoutStep1").addEventListener("submit", (e) => {
  e.preventDefault();
  const deliveryMethod = document.querySelector('input[name="deliveryMethod"]:checked').value;
  checkoutDraft = {
    name: document.getElementById("shipName").value.trim(),
    email: document.getElementById("shipEmail").value.trim(),
    address: document.getElementById("shipAddress").value.trim(),
    city: document.getElementById("shipCity").value.trim(),
    zip: document.getElementById("shipZip").value.trim(),
    deliveryMethod
  };
  const totals = calculateCartTotals(deliveryMethod);
  document.getElementById("checkoutMiniSummary").innerHTML = `
    <strong>Shipping to:</strong> ${checkoutDraft.name}, ${checkoutDraft.address}, ${checkoutDraft.city}<br/>
    <strong>Total Due:</strong> ${fmt(totals.total)} (includes ${fmt(totals.shipping)} shipping &amp; ${fmt(totals.tax)} tax)
  `;
  showCheckoutStep(2);
});

document.getElementById("backToStep1").addEventListener("click", () => showCheckoutStep(1));

// Auto-format credit card input
document.getElementById("cardNumber").addEventListener("input", (e) => {
  const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
  e.target.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
});

document.getElementById("checkoutStep2").addEventListener("submit", (e) => {
  e.preventDefault();
  const totals = calculateCartTotals(checkoutDraft.deliveryMethod);
  const orderId = `APX-${Math.floor(100000 + Math.random() * 900000)}`;
  const orderRecord = {
    id: orderId,
    date: new Date().toLocaleDateString(),
    status: "Processing & Packed",
    total: totals.total,
    shippingAddress: `${checkoutDraft.address}, ${checkoutDraft.city} ${checkoutDraft.zip}`,
    items: state.cart.map((item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      return { name: p ? p.name : "Item", size: item.size, qty: item.qty, price: p ? p.price : 0 };
    })
  };

  state.orders.unshift(orderRecord);
  state.cart = [];
  state.promoCode = null;
  saveState();
  renderCart();

  document.getElementById("confirmedOrderId").textContent = `#${orderId}`;
  showCheckoutStep(3);
  showToast("Order placed successfully!");
});

document.getElementById("finishOrderBtn").addEventListener("click", closeAllPanels);

// =========================================================
// 8. USER ACCOUNT & ORDER TRACKING MODULE
// =========================================================
function renderAccountModal() {
  const body = document.getElementById("accountModalBody");
  const ordersHtml = state.orders.length
    ? state.orders
        .map(
          (o) => `
      <div class="order-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <strong>Order #${o.id}</strong>
          <span class="order-status">${o.status}</span>
        </div>
        <div style="color:var(--text-muted);font-size:0.82rem;margin-bottom:6px">${o.date} &bull; ${o.shippingAddress}</div>
        <div>${o.items.map((i) => `${i.qty}x ${i.name} (${i.size})`).join(", ")}</div>
        <div style="margin-top:6px;font-weight:700">Total Paid: ${fmt(o.total)}</div>
      </div>`
        )
        .join("")
    : `<p style="color:var(--text-muted)">No orders placed yet. Your completed checkouts will appear here.</p>`;

  if (!state.user) {
    body.innerHTML = `
      <h3>Sign In to Apex Athletics</h3>
      <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:14px">Save your profile for faster checkout and order tracking.</p>
      <form id="loginForm">
        <div class="form-group" style="margin-bottom:10px">
          <label for="loginName">Full Name</label>
          <input type="text" id="loginName" required placeholder="Alex Morgan" />
        </div>
        <div class="form-group" style="margin-bottom:14px">
          <label for="loginEmail">Email Address</label>
          <input type="email" id="loginEmail" required placeholder="alex@example.com" />
        </div>
        <button type="submit" class="btn btn-primary btn-full">Continue as Member</button>
      </form>
      <div style="margin-top:24px;padding-top:18px;border-top:1px solid var(--border)">
        <h4 style="margin-bottom:10px">Recent Guest Orders (${state.orders.length})</h4>
        ${ordersHtml}
      </div>
    `;
    body.querySelector("#loginForm").onsubmit = (e) => {
      e.preventDefault();
      state.user = {
        name: body.querySelector("#loginName").value.trim(),
        email: body.querySelector("#loginEmail").value.trim()
      };
      saveState();
      updateAccountLabel();
      renderAccountModal();
      showToast(`Welcome back, ${state.user.name}!`);
    };
  } else {
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
        <div>
          <h3>${state.user.name}</h3>
          <small style="color:var(--text-muted)">${state.user.email}</small>
        </div>
        <button class="btn btn-outline btn-sm" id="logoutBtn" style="color:var(--danger);border-color:var(--border)">Sign Out</button>
      </div>
      <h4 style="margin-bottom:12px">Order History &amp; Tracking (${state.orders.length})</h4>
      ${ordersHtml}
    `;
    body.querySelector("#logoutBtn").onclick = () => {
      state.user = null;
      saveState();
      updateAccountLabel();
      renderAccountModal();
      showToast("Signed out");
    };
  }
}

function updateAccountLabel() {
  document.getElementById("accountLabel").textContent = state.user
    ? state.user.name.split(" ")[0]
    : "Account";
}

// =========================================================
// 9. EVENT LISTENERS, TIMERS & INITIALIZATION
// =========================================================
function setCategory(cat) {
  state.filters.category = cat;
  state.filters.flashOnly = false;
  document.querySelectorAll(".main-nav .nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === cat);
  });
  const radio = document.querySelector(`input[name="catFilter"][value="${cat}"]`);
  if (radio) radio.checked = true;
  renderCatalog();
}

document.querySelectorAll(".main-nav .nav-link, .cat-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    setCategory(btn.dataset.category);
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("logoReset").addEventListener("click", (e) => {
  e.preventDefault();
  setCategory("all");
});

document.getElementById("flashFilterBtn").addEventListener("click", () => {
  state.filters.category = "all";
  state.filters.flashOnly = true;
  renderCatalog();
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  state.filters.search = e.target.value.trim();
  renderCatalog();
});

document.querySelectorAll('input[name="catFilter"]').forEach((r) => {
  r.addEventListener("change", (e) => setCategory(e.target.value));
});

document.getElementById("priceRange").addEventListener("input", (e) => {
  state.filters.maxPrice = Number(e.target.value);
  document.getElementById("priceValue").textContent = `$${e.target.value}`;
  renderCatalog();
});

document.querySelectorAll(".brand-cb").forEach((cb) => {
  cb.addEventListener("change", () => {
    state.filters.brands = Array.from(document.querySelectorAll(".brand-cb:checked")).map((x) => x.value);
    renderCatalog();
  });
});

document.getElementById("inStockOnly").addEventListener("change", (e) => {
  state.filters.inStockOnly = e.target.checked;
  renderCatalog();
});

document.getElementById("topRatedOnly").addEventListener("change", (e) => {
  state.filters.topRatedOnly = e.target.checked;
  renderCatalog();
});

document.getElementById("sortSelect").addEventListener("change", (e) => {
  state.filters.sort = e.target.value;
  renderCatalog();
});

document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  state.filters = { ...defaultState.filters };
  document.getElementById("searchInput").value = "";
  document.getElementById("priceRange").value = 300;
  document.getElementById("priceValue").textContent = "$300";
  document.querySelectorAll(".brand-cb").forEach((cb) => (cb.checked = false));
  document.getElementById("inStockOnly").checked = false;
  document.getElementById("topRatedOnly").checked = false;
  document.getElementById("sortSelect").value = "featured";
  setCategory("all");
});

document.getElementById("cartBtn").addEventListener("click", () => openPanel("cartDrawer"));
document.getElementById("wishlistBtn").addEventListener("click", () => openPanel("wishlistDrawer"));
document.getElementById("accountBtn").addEventListener("click", () => {
  renderAccountModal();
  openPanel("accountModal");
});
document.getElementById("footerTrackOrder").addEventListener("click", (e) => {
  e.preventDefault();
  renderAccountModal();
  openPanel("accountModal");
});

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletterEmail").value.trim();
  showToast(`Subscribed ${email} to Apex Training Club!`);
  e.target.reset();
});

// Flash Sale Countdown Timer
let secondsLeft = 5 * 3600 - 1;
setInterval(() => {
  if (secondsLeft <= 0) secondsLeft = 5 * 3600;
  secondsLeft--;
  const h = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  document.getElementById("dealTimer").textContent = `${h}:${m}:${s}`;
}, 1000);

// Initial Boot
updateAccountLabel();
renderCatalog();
renderCart();
renderWishlist();