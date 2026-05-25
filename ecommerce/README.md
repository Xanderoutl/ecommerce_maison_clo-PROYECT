# Maison Clo — E-commerce de Ropa

Aplicación web de e-commerce para tienda de ropa, con panel de administración y tienda para clientes. Construida con HTML, CSS y JavaScript vanilla usando Web Components y localStorage.

---

## 🗂 Estructura del Proyecto

```
ecommerce/
├── admin/
│   └── index.html          # Panel de administración
├── store/
│   └── index.html          # Tienda e-commerce (vista cliente)
├── components/
│   └── store.js            # Lógica de datos, CRUD, utilidades, Web Components
├── styles/
│   ├── global.css          # Variables, reset, componentes globales (toast, modal, botones)
│   ├── admin.css           # Estilos del panel admin
│   └── store.css           # Estilos de la tienda
└── README.md
```

---

## 🚀 Cómo ejecutar

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/Proyecto_E-commerce_ApellidoNombre.git
   ```

2. Abre el proyecto con un servidor local (recomendado) o directamente en el navegador:
   - **Con Live Server (VS Code):** clic derecho en `store/index.html` → *Open with Live Server*
   - **Directo:** abre `store/index.html` o `admin/index.html` en el navegador

> ⚠️ Algunos navegadores bloquean módulos JS sin servidor local. Se recomienda Live Server.

---

## 🔐 Acceso al panel de administración

| Campo    | Valor           |
|----------|-----------------|
| Email    | admin@mail.com  |
| Contraseña | 123456        |

---

## ✨ Funcionalidades

### Panel de Administración (`admin/`)

| Módulo       | Funciones |
|-------------|-----------|
| **Login**    | Autenticación con email y contraseña. Redirección al dashboard. |
| **Dashboard**| Estadísticas: categorías, productos, pedidos e ingresos totales. Últimos 5 pedidos. |
| **Categorías** | Listar, crear (modal), editar y eliminar categorías. |
| **Productos** | Listar, crear, editar y eliminar productos (código, nombre, categoría, precio, imagen, descripción). |
| **Pedidos**  | Lista ordenada de más reciente a más antiguo. Vista de detalle por pedido. |

### Tienda Cliente (`store/`)

| Vista           | Funciones |
|----------------|-----------|
| **Inicio**      | Grid de productos con imagen, nombre y precio. Búsqueda en tiempo real. Filtro por categorías. |
| **Detalle**     | Imagen ampliada, nombre, descripción, precio. Botones: agregar al carrito y volver. |
| **Carrito**     | Panel lateral con productos seleccionados, total y botón comprar. |
| **Checkout**    | Formulario de datos del cliente (ID, nombre, dirección, teléfono, email). Crea el pedido con fecha. |

---

## 🧱 Tecnologías utilizadas

- **HTML5** — estructura semántica
- **CSS3** — variables CSS, flexbox, grid, animaciones, diseño responsive
- **JavaScript ES6+** — módulos, clases, arrow functions
- **Web Components** — `<product-card>` con Custom Elements API
- **localStorage** — persistencia de datos (categorías, productos, pedidos, carrito)
- **Google Fonts** — Playfair Display + DM Sans

---

## 🎨 Diseño UI/UX

- Paleta: crema, tinta (ink), acento terracota (`#C8502A`), dorado
- Tipografía: *Playfair Display* (display/headings) + *DM Sans* (cuerpo)
- Estética editorial, elegante y responsiva
- Mensajes de éxito/error mediante toasts animados
- Modales para formularios CRUD
- Totalmente responsive (mobile, tablet, desktop)

---

## 💾 Esquema de datos (localStorage)

```js
// Categoría
{ id: 'cat1', name: 'Camisetas', description: '...' }

// Producto
{ id: 'p1', code: 'CAM-001', name: '...', category: 'cat1',
  price: 89000, image: 'https://...', description: '...' }

// Pedido
{ id: 'ord...', date: '2025-06-01T...', total: 234000,
  customer: { idNumber, name, address, phone, email },
  items: [ ...productos del carrito ] }

// Carrito
[ { ...producto, qty: 2 } ]
```

---

## 📝 Conventional Commits

Ejemplos de commits usados durante el desarrollo:

```
feat: add product card web component
feat: implement localStorage CRUD for categories
feat: add cart panel with slide-in animation
feat: add order checkout form with validation
fix: prevent cart from showing when empty
style: refine admin sidebar and topbar layout
docs: add README with project structure
```

---

## 👤 Autor

Proyecto desarrollado como parte del bootcamp frontend.
