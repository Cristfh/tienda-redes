import { Suspense } from "react"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { prisma } from "@/lib/prisma"
import { getOrCreateActiveCart } from "@/lib/actions/cart"
import { YappySimulatorForm } from "@/components/YappySimulatorForm"

async function YappySimulatorContent() {
  await connection()

  const activeCart = await getOrCreateActiveCart(false, { id: true })

  if (!activeCart) redirect("/carrito")

  const cart = await prisma.cart.findUnique({
    where: { id: activeCart.id },
    include: { items: { include: { variant: true } } }
  })

  if (!cart || cart.items.length === 0) redirect("/carrito")

  const subtotal = cart.items.reduce(
    (sum, item) => sum + Number(item.variant.price) * item.quantity,
    0
  )
  const total = subtotal * 1.07

  return <YappySimulatorForm key={total.toFixed(2)} total={total} />
}

function YappySimulatorLoading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#eaf5fc] p-2 sm:p-5">
      <div className="flex h-[calc(100dvh-1rem)] w-full max-w-[390px] animate-pulse items-center justify-center rounded-[2.7rem] border-[9px] border-[#18212b] bg-[#f4faff] sm:h-[min(820px,calc(100dvh-2.5rem))] max-sm:max-w-none max-sm:rounded-none max-sm:border-0">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#b2d2ef] border-t-[#1472bd]" />
      </div>
    </div>
  )
}

export default function YappySimulatorPage() {
  return (
    <Suspense fallback={<YappySimulatorLoading />}>
      <YappySimulatorContent />
    </Suspense>
  )
}
