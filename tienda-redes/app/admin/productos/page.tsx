// app/admin/productos/page.tsx
import { Suspense } from 'react';
import { PrismaClient } from '@prisma/client';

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
              <th className="px-6 py-4 font-medium">Nombre del Producto</th>
              <th className="px-6 py-4 font-medium">Marca</th>
              <th className="px-6 py-4 font-medium">Variantes</th>
              <th className="px-6 py-4 font-medium text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-zinc-800/50 transition-colors">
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
                  <button className="text-emerald-500 hover:text-emerald-400 text-sm font-medium mr-4">
                    Editar
                  </button>
                  <button className="text-red-500 hover:text-red-400 text-sm font-medium">
                    Eliminar
                  </button>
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