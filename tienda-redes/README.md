# Tienda de Redes

Tienda en línea para explorar y vender equipos de redes y conectividad. Incluye catálogo de productos, ofertas, carrito, cuentas de usuario, pedidos y un panel administrativo.

## Tecnologías

- Next.js 16 y React 19 con TypeScript
- Tailwind CSS 4
- PostgreSQL y Prisma ORM
- NextAuth.js para autenticación
- Registro público de clientes con contraseñas protegidas mediante hash
- Vitest para pruebas
- Generación de códigos QR para compartir el sitio

## Requisitos

- Node.js 20.9 o posterior
- npm
- Una base de datos PostgreSQL accesible desde la aplicación (por ejemplo, Neon)

## Instalación local

Desde la raíz del repositorio, entra a la carpeta del proyecto:

```bash
cd tienda-redes
npm install
```

Crea un archivo `.env` en esta carpeta con las variables necesarias:

```env
DATABASE_URL="postgresql://USUARIO:CONTRASENA@HOST:5432/BASE_DE_DATOS?sslmode=require"
NEXTAUTH_SECRET="tu-clave-secreta"

# Solo son necesarios si vas a ejecutar npm run db:seed
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="elige-una-clave-segura"
```

`DATABASE_URL` debe ser la cadena de conexión de tu base de datos. Para generar un valor seguro para `NEXTAUTH_SECRET`, puedes ejecutar:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

No publiques ni compartas el archivo `.env` ni sus valores.

Aplica las migraciones a la base de datos:

```bash
npx prisma migrate deploy
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Los clientes nuevos pueden crear una cuenta desde `/registro` o desde el enlace del login. Las cuentas públicas se crean como clientes; la cuenta administradora se configura aparte con `ADMIN_EMAIL` y `ADMIN_PASSWORD` al ejecutar el seed.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la compilación de producción |
| `npm start` | Inicia el servidor de producción compilado |
| `npm run lint` | Ejecuta ESLint |
| `npm test` | Ejecuta las pruebas con Vitest |
| `npm run db:seed` | Carga datos de ejemplo y crea un administrador con `ADMIN_EMAIL` y `ADMIN_PASSWORD` |

## Publicar en Vercel

1. Sube el repositorio a GitHub e impórtalo desde [Vercel](https://vercel.com/).
2. Si Vercel muestra **Root Directory**, selecciona `tienda-redes`.
3. En **Settings → Environment Variables**, agrega `DATABASE_URL` y `NEXTAUTH_SECRET` para Production (y Preview si también quieres probar esas versiones).
4. Configura **Build Command** como:

   ```bash
   npx prisma migrate deploy && npm run build
   ```

5. Despliega el proyecto. Vercel proporcionará una URL HTTPS pública. Al abrir el sitio desde esa URL, el botón de compartir generará un QR que apunta a la dirección pública.

No subas credenciales al repositorio. La URL `localhost` solo funciona en el dispositivo donde se está ejecutando el servidor.
El seed no contiene credenciales predeterminadas; configura `ADMIN_EMAIL` y `ADMIN_PASSWORD` antes de ejecutarlo.

## Nota sobre pagos

El flujo de checkout actual registra los pedidos como pagados y no integra un procesador de pagos real. Antes de aceptar pagos reales, integra y valida un proveedor de pago.
