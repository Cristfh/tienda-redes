# Informe de estructura del sitio

**Proyecto:** Tienda de Redes  
**Fecha:** 30 de noviembre de 2026

## Resumen

Es una tienda en línea para productos de redes y conectividad. Está construida con Next.js y React usando TypeScript. Los datos se guardan en PostgreSQL y el acceso a la base de datos se gestiona con Prisma.

## Tecnologías

| Área | Tecnología | Uso |
| --- | --- | --- |
| Lenguaje | TypeScript y JavaScript | Lógica, páginas y componentes de la aplicación |
| Interfaz | React 19 | Componentes y pantallas interactivas |
| Framework web | Next.js 16 (App Router) | Páginas, navegación, renderizado y endpoints del servidor |
| Estilos | Tailwind CSS 4 | Diseño adaptable y estilos de la interfaz |
| Base de datos | PostgreSQL | Almacenamiento persistente |
| ORM | Prisma 6 | Modelos, consultas y migraciones de la base de datos |
| Autenticación | NextAuth.js | Inicio de sesión y sesiones |
| Pruebas | Vitest | Pruebas automatizadas |
| Iconos y animaciones | Lucide React y Framer Motion | Iconografía y efectos visuales |

## Organización del código

- `app/`: páginas, rutas y layouts de Next.js.
  - `app/page.tsx`: inicio.
  - `app/productos/`: catálogo y detalle de cada producto.
  - `app/ofertas/`: productos en oferta.
  - `app/carrito/`: carrito de compras.
  - `app/checkout/`: checkout, simulador de Yappy y confirmación de compra.
  - `app/login/`: inicio de sesión.
  - `app/mis-pedidos/`: pedidos del cliente.
  - `app/admin/`: panel administrativo, productos y pedidos.
  - `app/api/auth/`: endpoint de autenticación de NextAuth.
- `components/`: componentes reutilizables de interfaz, como tarjetas de producto, carrito, checkout y navegación.
- `lib/actions/`: operaciones del servidor para carrito, checkout y administración.
- `lib/`: conexión compartida con Prisma y utilidades.
- `prisma/schema.prisma`: definición de tablas y relaciones.
- `prisma/migrations/`: cambios versionados del esquema de base de datos.
- `prisma/seed.ts`: carga inicial de datos de ejemplo y creación del administrador.
- `public/`: archivos estáticos públicos; las imágenes de productos cargadas localmente se guardan en `public/uploads/`.
- `tests/`: pruebas automatizadas.

## Datos almacenados

El esquema de Prisma define, entre otros, estos modelos:

- **Usuarios y direcciones:** `User`, `Address`.
- **Catálogo:** `Product`, `Category`, `Brand`, `Variant`, `Review`.
- **Compras:** `Cart`, `CartItem`, `Order`, `OrderItem`, `Payment`.

Los productos pueden tener varias variantes, como presentaciones o SKU, y una lista de imágenes.

## Base de datos

El esquema está configurado para **PostgreSQL**. La aplicación obtiene la conexión desde la variable de entorno `DATABASE_URL`; el proveedor y la ubicación exactos de la base de datos no se pueden determinar solo con el código. El README menciona Neon como una opción, no como una confirmación de que esa sea la base actualmente usada.

No se deben compartir ni publicar los valores de `.env`. Entre las variables documentadas están `DATABASE_URL` y `NEXTAUTH_SECRET`.

## Servidor y publicación

- **Desarrollo local:** se inicia con `npm run dev` y se abre en `http://localhost:3000`. En este modo Next.js ejecuta el servidor de desarrollo sobre Node.js en la computadora local.
- **Producción:** el proyecto incluye los comandos `npm run build` y `npm start`, que generan y ejecutan la versión de producción de Next.js sobre Node.js.
- **Proveedor de hosting actual:** no está confirmado por los archivos inspeccionados. El README contiene instrucciones para publicar en Vercel, pero eso no demuestra que el sitio ya esté desplegado allí.

## Funcionalidades y observaciones

El proyecto tiene catálogo, ofertas, autenticación, carrito, checkout, pedidos y administración. El flujo de Yappy está implementado como **simulador**; no se encontró integración con un procesador de pagos real.

Las imágenes subidas actualmente se guardan en `public/uploads/`. Para producción en plataformas con sistema de archivos efímero, como los despliegues serverless, conviene migrar esas imágenes a un almacenamiento persistente externo antes de depender de ellas en vivo.

## Comandos útiles

Desde la carpeta del proyecto:

```bash
npm run dev       # iniciar desarrollo local
npm run lint      # revisar estilo y errores de lint
npm test          # ejecutar pruebas
npm run build     # crear compilación de producción
npm start         # servir la compilación de producción
npm run db:seed   # cargar datos iniciales (requiere variables de administrador)
```
