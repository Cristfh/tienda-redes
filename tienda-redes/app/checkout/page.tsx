// app/checkout/page.tsx
import { Suspense } from "react"
import { prisma } from "@/lib/prisma"
import { cookies } from "next/headers"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { CheckoutForm } from "@/components/CheckoutForm"
import { formatCurrency } from "@/lib/utils"
import Link from "next/link"
import { redirect } from "next/navigation"
import { ArrowLeft, ShieldCheck } from "lucide-react"

async function CheckoutContent() {
  const session = await getServerSession(authOptions)
  const cookieStore = await cookies()
  const sessionId = cookieStore.get("cart_session")?.value

  const cart = await prisma.cart.findFirst({
    where: { OR: [{ userId: session?.user?.id }, { sessionId }], status: "active" },
    include: { items: { include: { variant: true } } }
  })

  if (!cart || cart.items.length === 0) redirect("/carrito")

  const subtotal = cart.items.reduce((acc, item) => acc + Number(item.variant.price) * item.quantity, 0)
  const total = subtotal * 1.07

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      {/* Lado Izquierdo: Formulario */}
      <div>
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-white mb-2">Finalizar Compra</h1>
          <p className="text-gray-400">Completa tus datos para procesar el pago de forma segura.</p>
        </div>
        <CheckoutForm total={total} />
      </div>
      
      {/* Lado Derecho: Resumen de la Orden (Cristal Oscuro) */}
      <div className="bg-[#11161d] p-8 rounded-3xl border border-emerald-500/20 shadow-2xl sticky top-24">
        <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Resumen de tu orden</h2>
        <div className="space-y-4 text-sm text-gray-400 mb-6">
          {cart.items.map(item => (
            <div key={item.id} className="flex justify-between items-center">
              <span className="flex items-center gap-2">
                <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-xs font-bold">{item.quantity}x</span>
                {item.variant.name}
              </span>
              <span className="font-medium text-gray-200">{formatCurrency(Number(item.variant.price) * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-4 flex justify-between font-black text-2xl text-white">
          <span>Total a pagar</span>
          <span className="text-emerald-400">{formatCurrency(total)}</span>
        </div>
        <div className="mt-6 flex items-center gap-2 text-xs text-gray-500 bg-white/5 p-3 rounded-lg justify-center">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          Pago 100% seguro y encriptado
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-[#0a0f14] py-12 relative overflow-hidden">
      {/* Resplandor verde de fondo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <Link href="/carrito" className="inline-flex items-center gap-2 text-emerald-400 text-sm mb-8 hover:text-emerald-300 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Volver al carrito
        </Link>
        <Suspense fallback={<div className="animate-pulse h-64 bg-[#11161d] rounded-3xl"></div>}>
          <CheckoutContent />
        </Suspense>
      </div>
    </div>
  )
}