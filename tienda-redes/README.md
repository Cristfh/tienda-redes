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
ADMIN_NAME="Nombre del administrador"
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

Los clientes nuevos pueden crear una cuenta desde `/registro` o desde el enlace del login. Las cuentas públicas se crean como clientes; no pueden elegir un rol. Configura `ADMIN_NAME`, `ADMIN_EMAIL` y `ADMIN_PASSWORD` para crear tu cuenta administradora personalizada al ejecutar el seed. El seed deja como administrador únicamente al correo configurado y cambia el rol de los demás administradores a cliente.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la compilación de producción |
| `npm start` | Inicia el servidor de producción compilado |
| `npm run lint` | Ejecuta ESLint |
| `npm test` | Ejecuta las pruebas con Vitest |
| `npm run db:seed` | Carga datos de ejemplo y configura el único administrador con `ADMIN_NAME`, `ADMIN_EMAIL` y `ADMIN_PASSWORD` |

## Publicar en Vercel

1. Sube el repositorio a GitHub e impórtalo desde [Vercel](https://vercel.com/).
2. Si Vercel muestra **Root Directory**, selecciona `tienda-redes`.
3. En **Settings → Environment Variables**, agrega `DATABASE_URL`, `NEXTAUTH_SECRET` y `NEXTAUTH_URL` para Production. `NEXTAUTH_URL` debe ser la URL pública del sitio, por ejemplo `https://tu-dominio.vercel.app`, sin barra final. Agrega también `ADMIN_NAME`, `ADMIN_EMAIL` y `ADMIN_PASSWORD` como variables privadas para preparar la cuenta de administrador. No uses credenciales de administrador en Preview si no quieres habilitar una cuenta admin allí.
4. Configura **Build Command** como:

   ```bash
   npx prisma migrate deploy && npm run build
   ```

5. Despliega el proyecto. Vercel proporcionará una URL HTTPS pública.
6. Vincula esta carpeta con el proyecto de Vercel si todavía no lo está:

   ```bash
   npx vercel link
   ```

7. Ejecuta el seed una sola vez desde la carpeta `tienda-redes` con las variables de Production:

   ```bash
   npx vercel env run -e production -- npm run db:seed
   ```

   El seed carga datos de ejemplo, crea/actualiza el administrador con esas credenciales y cambia a cliente el rol de cualquier otro administrador existente. No compartas ni guardes la contraseña en el repositorio.

8. Al cerrar sesión, tanto desde el sitio como desde el panel, se vuelve a la página principal (`/`).

No subas credenciales al repositorio. La URL `localhost` solo funciona en el dispositivo donde se está ejecutando el servidor.
El seed no contiene credenciales predeterminadas; configura las variables del administrador antes de ejecutarlo.

## Nota sobre pagos

El flujo de checkout actual registra los pedidos como pagados y no integra un procesador de pagos real. Antes de aceptar pagos reales, integra y valida un proveedor de pago.
