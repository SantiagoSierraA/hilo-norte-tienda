# Hilo Norte: tienda online de ropa

Cátedra II de Introducción al Desarrollo Web / Móvil · Universidad Católica del Norte.

## Autor

**Santiago Sierra**

## Descripción

Una tienda de ropa y accesorios administraba su catálogo con planillas y redes sociales, lo que provocaba información
desactualizada de precios y stock, dificultad para encontrar prendas, ausencia de carrito y de un total antes de comprar,
y una interfaz que no se adaptaba a móviles.

**Hilo Norte** es el frontend de una tienda online para esa tienda. Sus características principales son:

- Catálogo con búsqueda por nombre, filtros combinables (categoría, talla, disponibilidad) y orden por precio.
- Detalle de cada producto con selector de talla y cantidad que respeta el stock.
- Carrito compartido entre páginas que se conserva al recargar.
- Compra simulada que valida los datos, registra el pedido, descuenta stock y muestra la confirmación.
- Historial de pedidos con su detalle.
- Administración de productos: crear, editar, eliminar con confirmación, cambiar precio, stock y destacado.
- Diseño responsive, accesible (WCAG AA) y con metadatos para SEO.

No incluye backend propio, base de datos tradicional, autenticación ni pagos reales, como indica el enunciado.

## Tecnologías

| Tecnología | Versión | Uso |
|---|---|---|
| Next.js (App Router) | 16.4.6 | Rutas, Server y Client Components, metadatos, `next/image` |
| React | 19.3.0 | Componentes, estados y hooks |
| TypeScript | 5 | Tipos de las entidades y de los componentes |
| Tailwind CSS | 4.3.3 | Estilos utilitarios, Flexbox, Grid y diseño responsive |
| JSON Server | 0.17.4 | API REST simulada sobre `db.json` (persistencia) |
| lucide-react | 1.74.0 | Íconos como componentes de React |
| ESLint | 9 | Revisión estática del código |

## Instalación

Requisitos: **Node.js 20 o superior** y npm.

```bash
git clone https://github.com/SantiagoSierraA/Catedra2_IDWM.git
cd Catedra2_IDWM
npm install
```

Opcional: copiar `.env.example` a `.env.local` para cambiar la URL de la API. Por defecto es `http://localhost:3001`.

## Ejecución

La aplicación necesita **dos terminales**: una para la API simulada y otra para Next.js.

```bash
# Terminal 1: API REST simulada con JSON Server (puerto 3001)
npm run api
```

```bash
# Terminal 2: aplicación Next.js (puerto 3000)
npm run dev
```

Abrir <http://localhost:3000>.

Otros comandos:

| Comando | Qué hace |
|---|---|
| `npm run build` | Compila para producción (la API debe estar corriendo para servir las páginas) |
| `npm start` | Sirve la versión compilada |
| `npm run lint` | Revisa el código con ESLint |

> JSON Server escribe los cambios en `db.json` (pedidos, stock, productos). Para volver a los datos originales:
> `git checkout -- db.json`.

## Datos

`db.json` es el archivo entregado por el docente. JSON Server lo expone como API REST: cada colección es un endpoint
(`/productos`, `/categorias`, `/pedidos`). Los `id` son strings (`"1"`), y los nuevos registros siguen ese formato (`"121"`, `"41"`).

| Colección | Registros | Atributos |
|---|---|---|
| `categorias` | 12 | `id`, `nombre`, `descripcion` |
| `productos` | 120 | `id`, `nombre`, `descripcion`, `precio`, `categoria`, `tallas[]`, `imagen`, `stock`, `destacado`, `marca`, `color`, `sku`, `fechaIngreso` |
| `pedidos` | 40 | `id`, `cliente`, `correo`, `direccion`, `productos[]`, `total`, `fecha`, `estado` |

- **`producto.categoria`** guarda el **nombre** de la categoría. Por eso el formulario de administración valida que ese nombre exista en `categorias`.
- **Tallas:** de ropa (XS a XXL), numéricas (34 a 46, para pantalones, jeans y zapatillas) y `Única` (accesorios).
- **Cada ítem de `pedido.productos`** tiene `productoId`, `nombre`, `talla`, `cantidad`, `precioUnitario` y `subtotal`.
- **`pedido.estado`** puede ser `Pendiente`, `Confirmado`, `En preparación`, `Enviado` o `Entregado`. Las compras nuevas se registran como `Confirmado`.

Operaciones que realiza la interfaz, todas mediante solicitudes HTTP a la API:

| Operación | Solicitud |
|---|---|
| Obtener productos, destacados y categorías | `GET /productos`, `GET /productos?destacado=true`, `GET /categorias` |
| Registrar un producto | `POST /productos` |
| Editar un producto | `PUT /productos/:id` |
| Marcar o desmarcar destacado | `PATCH /productos/:id` |
| Eliminar un producto | `DELETE /productos/:id` |
| Registrar un pedido | `POST /pedidos` |
| Consultar pedidos | `GET /pedidos?_sort=fecha&_order=desc`, `GET /pedidos/:id` |
| Actualizar stock después de una compra | `PATCH /productos/:id` con `{ stock }` |

## Funcionalidades

- **Página principal (`/`):** logotipo e identidad visual, navegación, sección de presentación, 8 productos destacados, accesos por categoría y pie de página.
- **Catálogo (`/productos`):**
  - Tarjetas reutilizables con imagen, nombre, precio, categoría, disponibilidad y enlace al detalle.
  - Búsqueda por nombre que ignora tildes y mayúsculas, filtros de categoría, talla y "solo disponibles", y orden por precio ascendente o descendente.
  - Todos se combinan. La portada abre el catálogo ya filtrado con `?categoria=` en la URL.
  - Cuando no hay resultados, muestra un mensaje con la opción de limpiar los filtros.
- **Detalle (`/productos/[id]`):**
  - Nombre, descripción, precio, categoría, tallas, stock, selector de talla y de cantidad.
  - Valida que la cantidad sea un entero positivo y que no supere el stock, contando lo que ya está en el carrito.
  - Si el producto está agotado lo avisa, y si no existe muestra una página propia de "no encontrado".
- **Carrito (`/carrito`):** lista de productos con talla, cantidad editable (con tope de stock), subtotal por ítem, total, eliminar y vaciar con confirmación. Se mantiene al navegar y al recargar.
- **Compra simulada (`/checkout`):**
  - Formulario con nombre, correo y dirección validados, y resumen de productos y total.
  - Al confirmar, vuelve a consultar el stock en la API, registra el pedido con un id único, descuenta el stock, vacía el carrito y redirige a `/checkout/confirmacion/[id]`, que muestra el número de pedido y el total.
  - Si otro cambio dejó el stock insuficiente, la compra se rechaza indicando qué producto falla, y el carrito se conserva.
- **Historial (`/pedidos` y `/pedidos/[id]`):** tabla con id, comprador, fecha, cantidad de productos, total y estado. El detalle muestra los productos incluidos.
- **Administración (`/admin/productos`):**
  - Listado con búsqueda, marcar o desmarcar destacado con un clic, editar y eliminar con un diálogo de confirmación.
  - El formulario de crear y editar valida que el nombre no esté vacío, que el precio y el stock sean enteros no negativos, que haya al menos una talla, que la categoría exista, que la imagen sea una URL `https` y que tenga SKU.
- **Errores y estados de interfaz:**
  - Carga con `loading.tsx` y botones con estado "Procesando…".
  - Errores de la API con `error.tsx` y botón para reintentar.
  - Rutas inexistentes con `not-found.tsx`.
  - Formularios con mensajes por campo y foco en el primer error.
  - Mensajes de éxito y error accesibles (`role="status"` / `role="alert"`).

## Arquitectura

Se sigue la arquitectura **modular por funcionalidades con capas ligeras** vista en la clase 12:

```
src/
├── app/                      Rutas (App Router): páginas, layout, loading, error y not-found
├── components/
│   ├── layout/               Navbar, Footer y Logo
│   └── ui/                   Componentes genéricos: Button, Field, Alert, Spinner, EmptyState, QuantityInput, ConfirmDialog
├── features/
│   ├── productos/            ProductCard, ProductGrid, Catalog, CatalogFilters, AddToCart, StockBadge
│   │                         filtros.ts (búsqueda, filtros y orden) · services/productos.ts (acceso a datos)
│   ├── carrito/              CartContext.tsx (estado compartido) · CartItem, CartView
│   ├── pedidos/              CheckoutForm, EstadoBadge · validaciones.ts · services/pedidos.ts y checkout.ts
│   └── admin/                AdminProductTable, ProductForm · validaciones.ts
├── lib/                      api.ts (cliente HTTP de JSON Server) · format.ts (precios CLP y fechas)
└── types/                    Producto, Categoria, Pedido
```

| Responsabilidad | Dónde está |
|---|---|
| **Páginas** | `app/` |
| **Componentes reutilizables** | `components/ui` y `features/*/components` |
| **Lógica de estados** | `features/carrito/CartContext.tsx` y el estado local de cada Client Component |
| **Acceso a datos** | `features/*/services` sobre `lib/api.ts` |
| **Utilidades compartidas** | `lib/` y las funciones puras `filtros.ts` y `validaciones.ts` |

Las páginas no hacen `fetch` directamente: llaman a los servicios. La lógica de compra, como revalidar el stock, crear el pedido y descontar unidades, vive en `features/pedidos/services/checkout.ts` y no en el componente.

## Estados

- **Carrito:**
  - `CartProvider` (Context API) envuelve la aplicación en `app/layout.tsx`, así cualquier Client Component lo lee con el hook `useCart()`. Esto evita el *prop drilling*.
  - El carrito guarda un ítem por producto y talla, y expone `agregar`, `cambiarCantidad`, `eliminar`, `vaciar`, `cantidadTotal` y `total`.
- **Persistencia:**
  - Un `useEffect` lee `localStorage` al montar. Se hace en un efecto porque `localStorage` solo existe en el navegador; leerlo durante el render produciría un error de hidratación.
  - Otro `useEffect` guarda cada cambio. Mientras no se ha leído, las vistas del carrito muestran "Cargando…".
- **Información compartida:** el contador del `Navbar`, el detalle de producto (stock ya agregado), el carrito y el checkout leen el mismo contexto, así que un cambio en uno se ve al instante en los demás.
- **Estado local:**
  - El catálogo usa `useState` para los filtros, `useMemo` para recalcular resultados solo cuando cambian.
  - Los formularios son controlados (`value` + `onChange` + `onSubmit`), y `useRef` lleva el foco al primer error o controla el `<dialog>` de confirmación.

## Renderizado

En el App Router los componentes son de servidor por defecto; solo lo interactivo usa `"use client"`.

| Parte | Estrategia | Por qué |
|---|---|---|
| Inicio, catálogo, detalle, historial, detalle de pedido, confirmación | **SSR**: Server Components que piden datos frescos en cada request (`cache: "no-store"`) | El stock y los pedidos cambian con cada compra. El HTML llega con el contenido, lo que ayuda al SEO |
| Filtros del catálogo, selector de talla y cantidad, navbar | **Client Components** dentro de páginas SSR | Necesitan estado y eventos del usuario |
| Carrito y checkout | **CSR**: la página define los metadatos y el contenido lo renderiza un Client Component | Dependen de `localStorage`, que solo existe en el navegador |
| Administración | **SSR** para la lista inicial y **CSR** para las acciones | Las acciones se reflejan al instante sin recargar la página |
| 404 y error | Server Component (404) y Client Component (error) | `error.tsx` debe ser de cliente para ofrecer "Reintentar" |

No se usó SSG ni ISR: los datos de la tienda cambian con el uso y deben mostrarse actualizados, como pide el enunciado.

**SEO:**

- `metadata` con plantilla de título (`%s | Hilo Norte`), descripción y Open Graph.
- `generateMetadata` en el detalle de producto, con su nombre, precio e imagen.
- Rutas comprensibles y `alt` descriptivo en las imágenes.
- `noindex` en el checkout, la confirmación, el detalle de pedido y la administración.

**Accesibilidad:**

- Etiquetas semánticas (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) y un solo `h1` por página.
- Enlace para saltar al contenido y foco visible con `:focus-visible`.
- `label` asociado a cada campo y `aria-invalid` y `aria-describedby` en los errores.
- Colores elegidos para cumplir contraste AA entre texto y fondo.
- Objetivos táctiles de al menos 44 px y respeto de `prefers-reduced-motion`.

## Rutas

| Ruta | Tipo | Finalidad |
|---|---|---|
| `/` | SSR | Página principal: presentación, destacados y categorías |
| `/productos` | SSR + cliente | Catálogo con búsqueda, filtros y orden |
| `/productos/[id]` | SSR dinámica | Detalle del producto y agregar al carrito |
| `/carrito` | CSR | Carrito de compras |
| `/checkout` | CSR | Formulario de compra simulada |
| `/checkout/confirmacion/[id]` | SSR dinámica | Confirmación con número de pedido y total |
| `/pedidos` | SSR | Historial de pedidos |
| `/pedidos/[id]` | SSR dinámica | Detalle de un pedido |
| `/admin/productos` | SSR + cliente | Listado administrable de productos |
| `/admin/productos/nuevo` | SSR + cliente | Registrar un producto |
| `/admin/productos/[id]/editar` | SSR + cliente | Editar un producto (precio, stock, destacado, etc.) |
| Cualquier otra | — | Página "No encontramos esta página" (`not-found.tsx`) |

## AI Disclosure

**Herramienta:** Claude Code (Anthropic), un asistente de programación usado desde el editor y la terminal. No se usaron otras herramientas de IA.

**Propósito:**

- Generar código inicial de componentes, páginas y servicios a partir de lo que yo le pedía para cada funcionalidad.
- Resolver dudas de implementación de Next.js 16 (por ejemplo, que `params` sea una promesa y el uso de `PageProps`).
- Identificar errores, como uno de compilación causado por un `try/catch` que ocultaba el renderizado dinámico de Next.js.
- Revisar accesibilidad, contraste y el cumplimiento de la rúbrica, apoyado por un subagente de Claude Code como segundo revisor.
- Redactar una primera versión de este README, que después ajusté.

**Componentes y funcionalidades donde se usó:**

- Configuración inicial, tipos y cliente de la API (`lib/api.ts`).
- Componentes de UI (`Button`, `Field`, `Alert`, `ConfirmDialog`) y layout (`Navbar`, `Footer`).
- Catálogo con búsqueda y filtros, detalle de producto, carrito con Context API, checkout, historial de pedidos y administración de productos.

**Cómo se revisaron, adaptaron y verificaron los resultados:**

Seguí el flujo de trabajo con IA visto en la clase 12, en vez de pedir la aplicación completa de una vez:

1. **Definir:** para cada funcionalidad expliqué qué se quería construir a partir del enunciado.
2. **Contextualizar:** indiqué el stack (Next.js App Router, TypeScript, Tailwind, JSON Server), la estructura por funcionalidades y las restricciones: sin backend propio, sin autenticación y usando lo visto en clases.
3. **Dividir:** avancé una rama `feature/*` a la vez y aprobé cada commit por separado.
4. **Revisar:** leí el código propuesto buscando los errores típicos de la IA que se vieron en clases: imports o propiedades que no existen, mezcla incorrecta de Server y Client Components, falta de estados de carga, error o resultados vacíos, interfaces que no se adaptan al móvil y código repetido. También quité comentarios y código que no hacían falta.
5. **Probar:** `npm run lint`, la comprobación de tipos y `npm run build` en cada funcionalidad, y pruebas manuales en el navegador con JSON Server corriendo sobre una copia de `db.json`:
   - Filtros combinados, por ejemplo pantalones talla 40, disponibles, ordenados por precio.
   - Tope de stock en el detalle y en el carrito, y carrito que se conserva al recargar.
   - Compra completa (registro del pedido y descuento de stock), y compra rechazada cuando el stock cambió.
   - Validaciones de los formularios, y crear, editar, destacar y eliminar productos.
   - Rutas inexistentes y vista móvil a 375 px.
6. **Refinar:** pedí cambios concretos según los problemas encontrados, por ejemplo cantidades decimales en el carrito o el menú móvil fuera del `nav`.
