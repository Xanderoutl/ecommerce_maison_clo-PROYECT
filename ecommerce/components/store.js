// ── DATA STORE (localStorage) ──────────────────────────────────────────────

const KEYS = {
  categories: 'ec_categories',
  products:   'ec_products',
  orders:     'ec_orders',
  cart:       'ec_cart',
  users:      'ec_users',
  session:    'ec_session',
};

function get(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch { return []; }
}
function set(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// ── Seed data ──────────────────────────────────────────────────────────────
function seedIfEmpty() {
  if (!get(KEYS.categories).length) {
    set(KEYS.categories, [
      { id: 'cat1', name: 'Camisetas', description: 'Tops y camisetas de temporada' },
      { id: 'cat2', name: 'Pantalones', description: 'Jeans, chinos y pantalones formales' },
      { id: 'cat3', name: 'Vestidos', description: 'Vestidos casuales y de ocasión' },
      { id: 'cat4', name: 'Accesorios', description: 'Bolsos, cinturones y más' },
    ]);
  }
  if (!get(KEYS.products).length) {
    set(KEYS.products, [
      { id: 'p1', code: 'CAM-001', name: 'Camiseta Lino Natural', category: 'cat1', price: 89000, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80', description: 'Camiseta de lino 100% natural, perfecta para el calor. Corte relajado y tejido transpirable.' },
      { id: 'p2', code: 'CAM-002', name: 'Blusa Seda Ivory', category: 'cat1', price: 145000, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80', description: 'Blusa en seda artificial con acabado nacarado. Elegante y versátil para cualquier ocasión.' },
      { id: 'p3', code: 'PAN-001', name: 'Jean Slim Oscuro', category: 'cat2', price: 175000, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80', description: 'Jean slim fit en denim premium. Tono oscuro que combina con todo tu guardarropa.' },
      { id: 'p4', code: 'PAN-002', name: 'Pantalón Culotte Crema', category: 'cat2', price: 128000, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4f8a?w=400&q=80', description: 'Pantalón culotte de tiro alto en tela fluida. Moderno y cómodo para el día a día.' },
      { id: 'p5', code: 'VES-001', name: 'Vestido Midi Floral', category: 'cat3', price: 210000, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80', description: 'Vestido midi con estampado floral en tela liviana. Ideal para eventos y salidas especiales.' },
      { id: 'p6', code: 'ACC-001', name: 'Bolso Tote Cuero', category: 'cat4', price: 285000, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80', description: 'Tote bag en cuero sintético de alta calidad. Amplio y resistente para el uso diario.' },
    ]);
  }
}

// ── Category CRUD ──────────────────────────────────────────────────────────
const Categories = {
  getAll: () => get(KEYS.categories),
  getById: (id) => get(KEYS.categories).find(c => c.id === id),
  add: (data) => {
    const cats = get(KEYS.categories);
    cats.push({ id: 'cat' + Date.now(), ...data });
    set(KEYS.categories, cats);
  },
  update: (id, data) => {
    const cats = get(KEYS.categories).map(c => c.id === id ? { ...c, ...data } : c);
    set(KEYS.categories, cats);
  },
  delete: (id) => {
    set(KEYS.categories, get(KEYS.categories).filter(c => c.id !== id));
  },
};

// ── Product CRUD ───────────────────────────────────────────────────────────
const Products = {
  getAll: () => get(KEYS.products),
  getById: (id) => get(KEYS.products).find(p => p.id === id),
  add: (data) => {
    const prods = get(KEYS.products);
    prods.push({ id: 'p' + Date.now(), ...data });
    set(KEYS.products, prods);
  },
  update: (id, data) => {
    const prods = get(KEYS.products).map(p => p.id === id ? { ...p, ...data } : p);
    set(KEYS.products, prods);
  },
  delete: (id) => {
    set(KEYS.products, get(KEYS.products).filter(p => p.id !== id));
  },
};

// ── Orders CRUD ────────────────────────────────────────────────────────────
const Orders = {
  getAll: () => get(KEYS.orders).sort((a, b) => new Date(b.date) - new Date(a.date)),
  getById: (id) => get(KEYS.orders).find(o => o.id === id),
  add: (data) => {
    const orders = get(KEYS.orders);
    const order = { id: 'ord' + Date.now(), date: new Date().toISOString(), ...data };
    orders.push(order);
    set(KEYS.orders, orders);
    return order;
  },
};

// ── Users CRUD ─────────────────────────────────────────────────────────────
const Users = {
  getAll: () => get(KEYS.users),
  getByEmail: (email) => get(KEYS.users).find(u => u.email === email.toLowerCase()),
  register: (data) => {
    const users = get(KEYS.users);
    if (users.find(u => u.email === data.email.toLowerCase())) return { ok: false, msg: 'Este correo ya está registrado' };
    const user = { id: 'u' + Date.now(), ...data, email: data.email.toLowerCase(), createdAt: new Date().toISOString() };
    users.push(user);
    set(KEYS.users, users);
    return { ok: true, user };
  },
  login: (email, password) => {
    const user = get(KEYS.users).find(u => u.email === email.toLowerCase() && u.password === password);
    if (!user) return { ok: false, msg: 'Correo o contraseña incorrectos' };
    return { ok: true, user };
  },
};

// ── Session ────────────────────────────────────────────────────────────────
const Session = {
  get: () => { try { return JSON.parse(localStorage.getItem(KEYS.session)); } catch { return null; } },
  set: (user) => localStorage.setItem(KEYS.session, JSON.stringify(user)),
  clear: () => localStorage.removeItem(KEYS.session),
  isLoggedIn: () => !!Session.get(),
};

// ── Cart ───────────────────────────────────────────────────────────────────
const Cart = {
  getAll: () => get(KEYS.cart),
  add: (product) => {
    const cart = get(KEYS.cart);
    const existing = cart.find(i => i.id === product.id);
    if (existing) { existing.qty = (existing.qty || 1) + 1; }
    else { cart.push({ ...product, qty: 1 }); }
    set(KEYS.cart, cart);
  },
  remove: (id) => {
    set(KEYS.cart, get(KEYS.cart).filter(i => i.id !== id));
  },
  clear: () => set(KEYS.cart, []),
  total: () => get(KEYS.cart).reduce((s, i) => s + i.price * (i.qty || 1), 0),
  count: () => get(KEYS.cart).reduce((s, i) => s + (i.qty || 1), 0),
};

// ── Utilities ──────────────────────────────────────────────────────────────
function formatPrice(n) {
  return '$' + Number(n).toLocaleString('es-CO');
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('es-CO', {
    year: 'numeric', month: 'long', day: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

function uid() { return Math.random().toString(36).slice(2, 9); }

// ── Toast ──────────────────────────────────────────────────────────────────
function toast(msg, type = 'default') {
  const container = document.getElementById('toast-container') || (() => {
    const el = document.createElement('div');
    el.id = 'toast-container';
    document.body.appendChild(el);
    return el;
  })();

  const icons = { success: '✓', error: '✕', default: 'ℹ' };
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span style="font-weight:600">${icons[type]||'ℹ'}</span> ${msg}`;
  container.appendChild(t);
  setTimeout(() => {
    t.classList.add('fade-out');
    setTimeout(() => t.remove(), 300);
  }, 3200);
}

// ── Modal helper ───────────────────────────────────────────────────────────
function openModal(title, bodyHTML, onConfirm, confirmLabel = 'Guardar') {
  closeModal();
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.id = 'app-modal';
  backdrop.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="modal-close" onclick="closeModal()">×</button>
      </div>
      <div class="modal-body">${bodyHTML}</div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-primary" id="modal-confirm-btn">${confirmLabel}</button>
      </div>
    </div>`;
  document.body.appendChild(backdrop);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
  document.getElementById('modal-confirm-btn').addEventListener('click', onConfirm);
}

function closeModal() {
  const m = document.getElementById('app-modal');
  if (m) m.remove();
}

function confirm(msg, onYes) {
  closeModal();
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.id = 'app-modal';
  backdrop.innerHTML = `
    <div class="modal-box" style="max-width:380px">
      <div class="modal-header"><h3>Confirmar</h3><button class="modal-close" onclick="closeModal()">×</button></div>
      <div class="modal-body"><p style="color:var(--warm-gray);font-size:14px">${msg}</p></div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-danger" id="modal-confirm-btn">Eliminar</button>
      </div>
    </div>`;
  document.body.appendChild(backdrop);
  document.getElementById('modal-confirm-btn').addEventListener('click', () => { closeModal(); onYes(); });
}

seedIfEmpty();
