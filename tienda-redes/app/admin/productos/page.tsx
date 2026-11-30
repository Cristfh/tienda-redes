// app/admin/productos/page.tsx
import { Suspense } from 'react';
import { PrismaClient } from '@prisma/client';
import { updateProductImage } from '@/lib/actions/admin';

const prisma = new PrismaClient();

// 1. Componente que busca los datos y arma la tabla
async function ListaProductos() {
  const products = await prisma.product.findMany({
    include: { brand: true, variants: true },
    orderBy: { createdAt: 'desc' },
  });

  // Si la base de datos está vacía, mostramos un mensaje
  if (products.length === 0) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center text-zinc-400">
        No hay productos registrados todavía.
      </div>
    );
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-zinc-950/50 border-b border-zinc-800 text-zinc-400 text-sm">
              <th className="px-6 py-4 font-medium">Imagen</th>
              <th className="px-6 py-4 font-medium">Nombre del Producto</th>
              <th className="px-6 py-4 font-medium">Marca</th>
              <th className="px-6 py-4 font-medium">Variantes</th>
              <th className="px-6 py-4 font-medium text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-zinc-800/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {Array.isArray(product.images) && product.images.length > 0 ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={String(product.images[0])}
                        alt={product.name}
                        className="h-14 w-14 rounded-lg object-cover border border-zinc-700"
                      />
                    ) : (
                      <div className="h-14 w-14 rounded-lg border border-dashed border-zinc-700 bg-zinc-950 flex items-center justify-center text-zinc-600 text-xs">
                        Sin foto
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-white font-medium">
                  {product.name}
                </td>
                <td className="px-6 py-4 text-zinc-400 text-sm">
                  {product.brand?.name || 'Sin marca'}
                </td>
                <td className="px-6 py-4 text-zinc-400 text-sm">
                  <span className="bg-zinc-800 text-zinc-300 py-1 px-2.5 rounded-full text-xs font-medium">
                    {product.variants?.length || 0} variantes
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <form action={updateProductImage} className="flex items-center justify-end gap-2">
                    <input type="hidden" name="productId" value={product.id} />
                    <input
                      type="file"
                      name="image"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="max-w-44 text-xs text-zinc-400 file:mr-2 file:rounded-md file:border-0 file:bg-zinc-800 file:px-3 file:py-2 file:text-xs file:font-medium file:text-zinc-200 hover:file:bg-zinc-700"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-md bg-emerald-600 px-3 py-2 text-xs font-medium text-white hover:bg-emerald-500"
                    >
                      Guardar foto
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 2. Componente que se muestra mientras cargan los datos (Skeleton)
function ProductosSkeleton() {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center text-zinc-400 animate-pulse">
      <p>Cargando productos...</p>
    </div>
  );
}

// 3. Página principal
export default function AdminProductosPage() {
  return (
    <div className="p-8 w-full max-w-7xl mx-auto">
      {/* Cabecera */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Productos</h1>
          <p className="text-sm text-zinc-400 mt-1">Gestiona tu inventario y precios</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm">
          + Nuevo Producto
        </button>
      </div>

      {/* Tabla envuelta en Suspense */}
      <Suspense fallback={<ProductosSkeleton />}>
        <ListaProductos />
      </Suspense>
    </div>
  );
}