// app/mis-pedidos/page.tsx
import { Suspense } from "react"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import Link from "next/link"
import { ShoppingBag, ArrowRight } from "lucide-react"
import { OrderCard } from "@/components/OrderCard"

async function OrdersList() {
  const session = await getServerSession(authOptions)
  
  if (!session || !session.user?.id) {
    redirect("/login")
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: { items: true }
  })

  // Estado vacío premium
  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 md:p-20 text-center shadow-sm border border-gray-100 max-w-2xl mx-auto">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag className="w-10 h-10 text-gray-400" />
        </div>
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Aún no tienes pedidos</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          Cuando realices tu primera compra, aparecerá aquí con todos los detalles.
        </p>
        <Link href="/productos" className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-all hover:scale-105 shadow-xl">
          Explorar Catálogo <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  // Convertimos los datos directamente a lo que la tarjeta necesita
  const formattedOrders = orders.map(order => ({
    id: order.id,
    orderNumber: order.orderNumber,
    createdAt: order.createdAt.toISOString(),
    total: Number(order.total),
    status: order.status as string,
    items: order.items.map(item => ({
      id: item.id,
      productName: item.productName,
      variantName: item.variantName || "",
      quantity: item.quantity,
      totalPrice: Number(item.totalPrice),
    }))
  }))

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {formattedOrders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  )
}

export default function MyOrdersPage() {
  return (
    <div className="min-h-screen bg-[#0a0f14] pt-32 pb-20">
      <main className="max-w-6xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Mi Historial</h1>
          <p className="text-gray-500 text-lg">Revisa el estado de tus compras recientes.</p>
        </div>
        
        <Suspense fallback={
          <div className="max-w-3xl mx-auto animate-pulse">
            <div className="h-48 bg-gray-200 rounded-3xl"></div>
          </div>
        }>
          <OrdersList />
        </Suspense>
      </main>
    </div>
  )
}