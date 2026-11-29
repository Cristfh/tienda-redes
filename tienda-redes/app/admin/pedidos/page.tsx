import { Suspense } from 'react';
import { prisma } from '@/lib/prisma';

async function ListaPedidos() {
  // SOLO pedimos los datos básicos para evitar errores de TypeScript
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
  });

  if (!orders || orders.length === 0) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center text-zinc-400">
        No hay pedidos registrados todavía.
      </div>
    );
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-zinc-950/50 border-b border-zinc-800 text-zinc-400 text-sm">
              <th className="px-6 py-4 font-medium">N° Pedido</th>
              <th className="px-6 py-4 font-medium">Fecha</th>
              <th className="px-6 py-4 font-medium">ID Cliente</th>
              <th className="px-6 py-4 font-medium">Estado</th>
              <th className="px-6 py-4 font-medium text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-zinc-800/50 transition-colors">
                <td className="px-6 py-4 text-white font-medium text-sm">
                  {order.orderNumber || `#${order.id.slice(-6).toUpperCase()}`}
                </td>
                <td className="px-6 py-4 text-zinc-400 text-sm">
                  {order.createdAt 
                    ? new Date(order.createdAt).toLocaleDateString('es-ES') 
                    : 'Sin fecha'}
                </td>
                <td className="px-6 py-4 text-zinc-400 text-sm truncate max-w-50">
                  {order.userId || 'Invitado'}
                </td>
                <td className="px-6 py-4">
                  <span className={`py-1 px-2.5 rounded-full text-xs font-medium ${
                    order.status === 'PENDING' ? 'bg-yellow-500/10 text-yellow-500' :
                    order.status === 'DELIVERED' ? 'bg-emerald-500/10 text-emerald-500' :
                    'bg-zinc-800 text-zinc-300'
                  }`}>
                    {order.status || 'PENDIENTE'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded-md text-xs font-medium transition-colors border border-zinc-700">
                    Ver detalle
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

function PedidosSkeleton() {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
    </div>
  );
}

export default function AdminPedidosPage() {
  return (
    <div className="p-8 w-full max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Pedidos</h1>
          <p className="text-sm text-zinc-400 mt-1">Gestiona las órdenes de tus clientes</p>
        </div>
      </div>

      <Suspense fallback={<PedidosSkeleton />}>
        <ListaPedidos />
      </Suspense>
    </div>
  );
}