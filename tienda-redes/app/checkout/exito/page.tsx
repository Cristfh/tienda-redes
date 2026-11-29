// app/checkout/exito/page.tsx
import { Suspense } from "react"
import { prisma } from "@/lib/prisma"
import { ElectronicInvoice } from "@/components/ElectronicInvoice"
import { notFound } from "next/navigation"

async function InvoiceContent({ searchParamsPromise }: { searchParamsPromise: Promise<{ order: string }> }) {
  const { order: orderNumber } = await searchParamsPromise

  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true }
  })

  if (!order) notFound()

  return (
    <ElectronicInvoice
      order={{
        id: order.id,
        orderNumber: order.orderNumber,
        createdAt: order.createdAt.toISOString(),
        subtotal: Number(order.subtotal),
        tax: Number(order.tax),
        total: Number(order.total),
        paymentMethod: order.paymentMethod,
        items: order.items.map((item) => ({
          id: item.id,
          productName: item.productName,
          quantity: item.quantity,
          totalPrice: Number(item.totalPrice),
        })),
      }}
    />
  )
}

export default function SuccessPage({ searchParams }: { searchParams: Promise<{ order: string }> }) {
  return (
    // 👇 Cambiamos a pt-32 para que no lo tape el Navbar y agregamos un resplandor de fondo
    <div className="min-h-screen relative flex flex-col items-center pt-32 pb-12 bg-[#1a1a1a] px-4 overflow-hidden">
      
      {/* Resplandor verde de fondo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-100 bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-lg">
        <Suspense fallback={
          <div className="bg-white p-10 rounded-2xl shadow-xl w-full animate-pulse h-96"></div>
        }>
          <InvoiceContent searchParamsPromise={searchParams} />
        </Suspense>
        </div>
    </div>
  )
}