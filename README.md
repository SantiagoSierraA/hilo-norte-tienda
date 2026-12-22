# Hilo Norte — Tienda online de ropa

**Hilo Norte** es una tienda online de ropa y accesorios construida con **Next.js (App Router)**.
Reemplaza un catálogo llevado en planillas y redes sociales por una tienda con precios y stock al
día, búsqueda y filtros, carrito persistente y un panel para administrar los productos.

Los datos se sirven desde una API REST simulada con **JSON Server** sobre `db.json` (120 productos,
12 categorías y 40 pedidos), así que el proyecto se puede ejecutar completo en local sin un backend
propio.

![Página de inicio de Hilo Norte](docs/capturas/inicio.png)

| Productos destacados | Catálogo con filtros |
|---|---|
| ![Productos destacados](docs/capturas/destacados.png) | ![Catálogo](docs/capturas/catalogo.png) |
| **Detalle de producto** | **Administración de productos** |
| ![Detalle de producto](docs/capturas/detalle-producto.png) | ![Administración](docs/capturas/admin-productos.png) |
| **Carrito** | **Compra** |
| ![Carrito](docs/capturas/carrito.png) | ![Checkout](docs/capturas/checkout.png) |

<p align="center"><img src="docs/capturas/movil-catalogo.png" alt="Catálogo en móvil" width="300"></p>

> Las fotos de los productos provienen de [Unsplash](https://unsplash.com) y se usan bajo la
> [Licencia Unsplash](https://unsplash.com/license).

## Funcionalidades

- **Catálogo** con búsqueda por nombre (ignora tildes y mayúsculas), filtros combinables de categoría,
  talla y disponibilidad, y orden por precio. Los filtros se pueden abrir desde la URL (`?categoria=`).
- **Detalle de producto** con selector de talla y cantidad que respeta el stock, contando lo que ya
  está en el carrito.
- **Carrito** compartido entre páginas que se conserva al recargar, con cantidades editables,
  subtotales y total.
- **Compra simulada**: valida los datos del comprador, vuelve a consultar el stock, registra el pedido,
  descuenta unidades y muestra la confirmación. Si el stock cambió, rechaza la compra indicando el producto.
- **Historial de pedidos** con su detalle.
- **Administración de productos**: crear, editar, eliminar con confirmación, cambiar precio y stock, y
  marcar destacados con un clic.
- **Estados de interfaz** para carga, errores con reintento, resultados vacíos y página 404 propia.
- **Diseño responsive y accesible** (contraste AA, navegación por teclado, objetivos táctiles de 44 px)
  y metadatos para SEO.

## Tecnologías y versiones

| Pieza | Versión | Propósito |
|---|---|---|
| Next.js | 16.4.6 | Framework con **App Router** (`src/app`), Server y Client Components, `next/image`. |
| React / React DOM | 19.3.0 | Biblioteca de interfaz. |
| TypeScript | 5.x | Tipado de entidades y componentes. |
| Tailwind CSS | 4.3.3 | Estilos utilitarios y diseño responsive (con `@tailwindcss/turbopack`). |
| JSON Server | 0.17.4 | API REST simulada sobre `db.json`, con persistencia en el archivo. |
| lucide-react | 1.74.0 | Íconos como componentes de React. |
| ESLint + eslint-config-next | 9.x / 16.4.6 | Revisión estática (`npm run lint`). |

## Requisitos previos

- **Node.js 20 o superior** y npm.
- **Git**.

## Instalación

```bash
git clone https://github.com/SantiagoSierraA/hilo-norte-tienda.git
cd hilo-norte-tienda
npm install
```

## Variables de entorno

Opcional. Por defecto la app usa la API en `http://localhost:3001`.

```bash
cp .env.example .env.local   # Windows (PowerShell): Copy-Item .env.example .env.local
```

| Variable | Valor por defecto | Descripción |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:3001` | URL de la API REST (JSON Server). |

## Ejecución

La aplicación necesita **dos terminales**: una para la API y otra para Next.js.

```bash
# Terminal 1: API REST simulada (puerto 3001)
npm run api
```

```bash
# Terminal 2: aplicación (puerto 3000)
npm run dev
```

Abrir <http://localhost:3000>.

## Comandos

| Comando | Descripción |
|---|---|
| `npm run api` | Levanta JSON Server sobre `db.json` en el puerto 3001. |
| `npm run dev` | Servidor de desarrollo en <http://localhost:3000>. |
| `npm run build` | Compilación de producción (la API debe estar corriendo). |
| `npm run start` | Sirve la compilación de producción. |
| `npm run lint` | ESLint sobre todo el proyecto. |

## Estructura del proyecto

Arquitectura **modular por funcionalidades con capas ligeras**:

```text
src/
├── app/                 # Rutas (App Router): páginas, layout, loading, error y not-found
├── components/
│   ├── layout/          # Navbar, Footer y Logo
│   └── ui/              # Button, Field, Alert, Spinner, EmptyState, QuantityInput, ConfirmDialog
├── features/
│   ├── productos/       # Tarjetas, grilla, catálogo y filtros · filtros.ts · services/productos.ts
│   ├── carrito/         # CartContext.tsx (estado compartido) · CartItem, CartView
│   ├── pedidos/         # CheckoutForm, EstadoBadge · validaciones.ts · services/pedidos.ts y checkout.ts
│   └── admin/           # AdminProductTable, ProductForm · validaciones.ts
├── lib/                 # api.ts (cliente HTTP) · format.ts (precios CLP y fechas)
└── types/               # Producto, Categoria, Pedido
db.json                  # Datos de la API simulada
docs/capturas/           # Capturas de pantalla de este README
```

Las páginas no hacen `fetch` directamente: llaman a los servicios de cada funcionalidad, que usan el
cliente de `lib/api.ts`. La lógica de compra (revalidar stock, crear el pedido y descontar unidades)
vive en `features/pedidos/services/checkout.ts`, no en los componentes.

## Rutas

| Ruta | Renderizado | Finalidad |
|---|---|---|
| `/` | SSR | Presentación, productos destacados y categorías. |
| `/productos` | SSR + cliente | Catálogo con búsqueda, filtros y orden. |
| `/productos/[id]` | SSR dinámica | Detalle del producto y agregar al carrito. |
| `/carrito` | CSR | Carrito de compras. |
| `/checkout` | CSR | Formulario de compra simulada. |
| `/checkout/confirmacion/[id]` | SSR dinámica | Número de pedido y total. |
| `/pedidos` y `/pedidos/[id]` | SSR | Historial y detalle de pedidos. |
| `/admin/productos` | SSR + cliente | Listado administrable de productos. |
| `/admin/productos/nuevo` y `/admin/productos/[id]/editar` | SSR + cliente | Crear y editar productos. |

## Datos y API

JSON Server expone cada colección de `db.json` como un endpoint REST.

| Colección | Registros | Atributos principales |
|---|---|---|
| `categorias` | 12 | `id`, `nombre`, `descripcion` |
| `productos` | 120 | `id`, `nombre`, `precio`, `categoria`, `tallas[]`, `imagen`, `stock`, `destacado`, `marca`, `color`, `sku` |
| `pedidos` | 40 | `id`, `cliente`, `correo`, `direccion`, `productos[]`, `total`, `fecha`, `estado` |

| Operación | Solicitud |
|---|---|
| Productos, destacados y categorías | `GET /productos`, `GET /productos?destacado=true`, `GET /categorias` |
| Crear, editar y eliminar un producto | `POST /productos`, `PUT /productos/:id`, `DELETE /productos/:id` |
| Marcar destacado o actualizar stock | `PATCH /productos/:id` |
| Registrar y consultar pedidos | `POST /pedidos`, `GET /pedidos?_sort=fecha&_order=desc`, `GET /pedidos/:id` |

## Decisiones técnicas

- **Renderizado:** las páginas con datos que cambian (catálogo, detalle, pedidos) son Server Components
  con `cache: "no-store"`, para mostrar stock y pedidos siempre al día y entregar HTML indexable. El
  carrito y el checkout son Client Components porque dependen de `localStorage`.
- **Estado del carrito:** `CartProvider` (Context API) envuelve la app y se lee con `useCart()`, sin
  *prop drilling*. Se sincroniza con `localStorage` en un `useEffect` para evitar errores de hidratación.
- **Formularios:** controlados, con validación por campo, `aria-invalid` / `aria-describedby` y foco
  en el primer error.
- **SEO:** plantilla de título (`%s | Hilo Norte`), Open Graph, `generateMetadata` en el detalle de
  producto y `noindex` en checkout, pedidos y administración.

## Resolución de problemas frecuentes

| Problema | Solución |
|---|---|
| La página muestra un error al cargar datos | Verifica que `npm run api` esté corriendo en el puerto 3001. |
| Los datos quedaron modificados tras probar compras | JSON Server escribe en `db.json`. Restaura el original con `git checkout -- db.json`. |
| `npm run build` falla al prerenderizar | La compilación consulta la API: levántala antes de compilar. |
