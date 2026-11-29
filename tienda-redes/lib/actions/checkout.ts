// lib/actions/checkout.ts
"use server"

import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { getOrCreateActiveCart } from "@/lib/actions/cart"

export async function processCheckout(method: "CASH" | "CARD" | "YAPPY") {
  try {
    const session = await getServerSession(authOptions)

    // Buscar el carrito activo del dueño (sin crearlo); incluye items con variantes
    const baseCart = await getOrCreateActiveCart(false, { id: true })
    const cart = baseCart
      ? await prisma.cart.findUnique({
          where: { id: baseCart.id },
          include: {
            items: { include: { variant: { include: { product: true } } } }
          }
        })
      : null

    if (!cart || cart.items.length === 0) {
      return { success: false, error: "El carrito está vacío" }
    }

    const subtotal = Math.round(cart.items.reduce((acc, item) => acc + Number(item.variant.price) * item.quantity, 0) * 100) / 100
    const tax = Math.round(subtotal * 0.07 * 100) / 100
    const total = Math.round((subtotal + tax) * 100) / 100
    const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`

    await prisma.$transaction(async (tx) => {
      await tx.order.create({
        data: {
          orderNumber,
          userId: session?.user?.id || null,
          status: "PAID",
          subtotal,
          tax,
          total,
          paymentMethod: method,
          paymentStatus: "CAPTURED",
          items: {
            create: cart.items.map(item => ({
              variantId: item.variantId,
              productName: item.variant.product.name,
              variantName: item.variant.name,
              quantity: item.quantity,
              unitPrice: item.variant.price,
              totalPrice: Number(item.variant.price) * item.quantity
            }))
          }
        }
      })

      // Descontar el stock de cada variante
      await Promise.all(cart.items.map(item =>
        tx.variant.update({
          where: { id: item.variantId },
          data: { stock: { decrement: item.quantity } }
        })
      ))

      // Vaciar el carrito
      await tx.cartItem.deleteMany({ where: { cartId: cart.id } })
      await tx.cart.update({ where: { id: cart.id }, data: { status: "completed" } })
    })

    // Retornamos éxito y el número de orden (sin redirigir)
    return { success: true, orderNumber }
    
  } catch (error) {
    console.error("ERROR AL GUARDAR ORDEN:", error)
    return { success: false, error: "Error interno al guardar la orden" }
  }
}