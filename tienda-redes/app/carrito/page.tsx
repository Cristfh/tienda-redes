// app/carrito/page.tsx
import { Suspense } from "react"
import { prisma } from "@/lib/prisma"
import { cookies } from "next/headers"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { formatCurrency } from "@/lib/utils"
import Link from "next/link"
import { ShoppingBag, ArrowRight } from "lucide-react"
import { RemoveCartButton } from "@/components/RemoveCartButton"

async function CartContent() {
  const session = await getServerSession(authOptions)
  const cookieStore = await cookies()
  const sessionId = cookieStore.get("cart_session")?.value

  const cart = await prisma.cart.findFirst({
    where: {
      OR: [{ userId: session?.user?.id }, { sessionId }],
      status: "active"
    },
    include: {
      items: { include: { variant: { include: { product: true } } } }
    }
  })

  // --- ESTADO VACÍO PREMIUM ---
  if (!cart || cart.items.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 md:p-20 text-center shadow-sm border border-gray-100 max-w-2xl mx-auto mt-12">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag className="w-10 h-10 text-gray-400" />
        </div>
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Tu carrito está vacío</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          Parece que aún no has agregado ningún equipo. Explora nuestro catálogo y encuentra la infraestructura perfecta para tu red.
        </p>
        <Link href="/productos" className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-all hover:scale-105 shadow-xl">
          Explorar Catálogo <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  // --- ESTADO CON PRODUCTOS ---
  const subtotal = cart.items.reduce((acc, item) => acc + (Number(item.variant.price) * item.quantity), 0)
  const tax = subtotal * 0.07
  const total = subtotal + tax

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Lista de productos (Izquierda) */}
      <div className="lg:col-span-2 space-y-4">
        {cart.items.map((item) => {
          let imageUrl = "https://placehold.co/200x200/e5e7eb/6b7280?text=Img"
          if (Array.isArray(item.variant.product.images) && item.variant.product.images.length > 0) {
            imageUrl = String(item.variant.product.images[0])
          }

          return (
            <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative group">
              <div className="w-full sm:w-32 aspect-square bg-gray-50 rounded-2xl overflow-hidden shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageUrl} alt={item.variant.product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              
              <div className="grow text-center sm:text-left">
                <h3 className="font-serif font-bold text-xl text-gray-900 mb-1">{item.variant.product.name}</h3>
                <p className="text-sm text-emerald-600 font-medium mb-2">{item.variant.name}</p>
                <p className="text-sm font-semibold text-gray-500">
                  {formatCurrency(Number(item.variant.price))} x {item.quantity}
                </p>
              </div>
              
              <div className="flex flex-col items-center sm:items-end gap-3 shrink-0">
                <p className="font-black text-2xl text-gray-900">
                  {formatCurrency(Number(item.variant.price) * item.quantity)}
                </p>
                <RemoveCartButton itemId={item.id} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Resumen de pago (Derecha) */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-fit sticky top-24">
        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Resumen del pedido</h2>
        
        <div className="space-y-4 text-sm text-gray-600 mb-8 border-b border-gray-100 pb-6">
          <div className="flex justify-between items-center">
            <span>Subtotal</span>
            <span className="font-medium text-gray-900">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>ITBMS (7%)</span>
            <span className="font-medium text-gray-900">{formatCurrency(tax)}</span>
          </div>
        </div>
        
        <div className="flex justify-between items-end mb-8">
          <span className="text-lg font-bold text-gray-900">Total</span>
          <span className="text-3xl font-black text-emerald-700">{formatCurrency(total)}</span>
        </div>

        <Link 
          href="/checkout"
          className="flex items-center justify-center gap-2 w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all hover:shadow-lg hover:shadow-emerald-600/30"
        >
          Proceder al pago <ArrowRight className="w-5 h-5" />
        </Link>
        
        <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
          Pago 100% seguro y encriptado
        </p>
      </div>
    </div>
  )
}

export default function CartPage() {
  return (
    <div className="min-h-screen bg-[#0a0f14] pt-32 pb-20">
      <main className="max-w-6xl mx-auto px-6">
        <div className="mb-10 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white">Tu Carrito</h1>
        </div>
        
        <Suspense fallback={
          <div className="animate-pulse space-y-4 max-w-2xl mx-auto">
            <div className="h-32 bg-gray-200 rounded-3xl"></div>
          </div>
        }>
          <CartContent />
        </Suspense>
      </main>
    </div>
  )
}