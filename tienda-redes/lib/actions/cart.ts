// lib/actions/cart.ts
"use server"

import { prisma } from "@/lib/prisma"
import { cookies } from "next/headers"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { revalidatePath } from "next/cache"

/**
 * Resuelve el carrito activo de un único dueño (usuario logueado o invitado).
 * Si `create` es true, lo crea cuando no existe. Devuelve null si no hay carrito
 * y no se debe crear (p. ej. invitado sin cookie).
 */
export async function getOrCreateActiveCart(create: boolean, select?: { id: true }) {
  const session = await getServerSession(authOptions)
  const cookieStore = await cookies()
  let sessionId = cookieStore.get("cart_session")?.value
  const userId = session?.user?.id

  // Invitado sin cookie: no hay dueño identificado
  if (!userId && !sessionId) {
    if (!create) return null
    sessionId = crypto.randomUUID()
    cookieStore.set("cart_session", sessionId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30 // 30 días
    })
  }

  // Buscar primero el carrito de usuario y adoptar su carrito de invitado si existe.
  let cart = await prisma.cart.findFirst({
    where: userId
      ? { userId, status: "active" }
      : { sessionId: sessionId!, status: "active" },
    ...(select ? { select } : {})
  })

  if (!cart && userId && sessionId) {
    const guestCart = await prisma.cart.findFirst({
      where: { sessionId, status: "active" },
      ...(select ? { select } : {})
    })

    if (guestCart) {
      cart = await prisma.cart.update({
        where: { id: guestCart.id },
        data: { userId, sessionId: null },
        ...(select ? { select } : {})
      })
    }
  }

  if (!cart && create) {
    cart = await prisma.cart.create({
      data: {
        userId: userId || null,
        sessionId: userId ? null : sessionId!,
        status: "active"
      },
      ...(select ? { select } : {})
    })
  }

  return cart ?? null
}

export async function addToCart(variantId: string, quantity: number = 1) {
  try {
    const cart = await getOrCreateActiveCart(true)
    if (!cart) {
      return { success: false, error: "No se encontró un carrito activo." }
    }

    // 2.5 Validar que la variante exista antes de agregarla
    const variant = await prisma.variant.findUnique({ where: { id: variantId } })
    if (!variant) {
      return { success: false, error: "El producto no existe" }
    }

    // 2.6 Validar stock: la cantidad total en el carrito no puede superar el stock disponible
    const existingItem = await prisma.cartItem.findUnique({
      where: { cartId_variantId: { cartId: cart.id, variantId: variantId } }
    })
    const currentQuantity = existingItem?.quantity ?? 0
    if (currentQuantity + quantity > variant.stock) {
      return { success: false, error: `Solo quedan ${variant.stock} unidades disponibles` }
    }

    // 3. Agregar el producto al carrito (o sumar cantidad si ya existe)
    await prisma.cartItem.upsert({
      where: {
        cartId_variantId: {
          cartId: cart.id,
          variantId: variantId
        }
      },
      update: {
        quantity: { increment: quantity }
      },
      create: {
        cartId: cart.id,
        variantId: variantId,
        quantity: quantity
      }
    })

    // Refrescamos la página del carrito para que muestre los cambios
    revalidatePath("/carrito")
    
    return { success: true }
  } catch (error) {
    console.error("Error al agregar al carrito:", error)
    return { success: false, error: "No se pudo agregar al carrito" }
  }
}

export async function removeFromCart(itemId: string): Promise<
  { success: true } | { success: false; error: string }
> {
  try {
    const cart = await getOrCreateActiveCart(false, { id: true })

    if (!cart) {
      return { success: false, error: "No se encontró un carrito activo." }
    }

    const result = await prisma.cartItem.deleteMany({
      where: { id: itemId, cartId: cart.id },
    })

    if (result.count === 0) {
      return { success: false, error: "El producto no está en tu carrito." }
    }

    revalidatePath("/carrito")
    return { success: true }
  } catch (error) {
    console.error("Error al eliminar del carrito:", error)
    return { success: false, error: "No se pudo eliminar el producto del carrito." }
  }
}