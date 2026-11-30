import { describe, it, expect, vi, beforeEach } from "vitest"
import { addToCart, getOrCreateActiveCart, removeFromCart } from "@/lib/actions/cart"
import { prismaMock } from "./setup"
import { getServerSession } from "next-auth"
import { cookies } from "next/headers"

const mockedSession = vi.mocked(getServerSession)
const mockedCookies = vi.mocked(cookies)

beforeEach(() => {
  vi.resetAllMocks()
  prismaMock.$transaction.mockImplementation(async (fn: (tx: unknown) => Promise<unknown>) =>
    fn(prismaMock)
  )
})

describe("addToCart — validaciones", () => {
  it("rechaza cuando el carrito no se puede resolver y no se debe crear", async () => {
    mockedSession.mockResolvedValue(null)
    mockedCookies.mockResolvedValue({ get: () => undefined, set: vi.fn() } as never)

    const result = await addToCart("v-1")

    expect(result.success).toBe(false)
    expect(prismaMock.cartItem.upsert).not.toHaveBeenCalled()
  })

  it("rechaza con error claro si la variante no existe", async () => {
    mockedSession.mockResolvedValue({ user: { id: "user-1" } } as never)
    mockedCookies.mockResolvedValue({ get: () => ({ value: "s-1" }), set: vi.fn() } as never)
    prismaMock.cart.findFirst.mockResolvedValue({ id: "cart-1" })
    prismaMock.variant.findUnique.mockResolvedValue(null)

    const result = await addToCart("v-inexistente")

    expect(result).toEqual({ success: false, error: "El producto no existe" })
    expect(prismaMock.cartItem.upsert).not.toHaveBeenCalled()
  })
})

describe("getOrCreateActiveCart — carrito de invitado al iniciar sesión", () => {
  it("vincula el carrito de la cookie al usuario si aún no tiene uno", async () => {
    mockedSession.mockResolvedValue({ user: { id: "user-1" } } as never)
    mockedCookies.mockResolvedValue({ get: () => ({ value: "s-1" }), set: vi.fn() } as never)
    prismaMock.cart.findFirst
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ id: "guest-cart-1" })
    prismaMock.cart.update.mockResolvedValue({ id: "guest-cart-1" })

    const result = await getOrCreateActiveCart(false, { id: true })

    expect(result).toEqual({ id: "guest-cart-1" })
    expect(prismaMock.cart.update).toHaveBeenCalledWith({
      where: { id: "guest-cart-1" },
      data: { userId: "user-1", sessionId: null },
      select: { id: true }
    })
  })
})

describe("addToCart — límite de stock", () => {
  it("rechaza cuando la cantidad solicitada excede el stock disponible", async () => {
    mockedSession.mockResolvedValue({ user: { id: "user-1" } } as never)
    mockedCookies.mockResolvedValue({ get: () => ({ value: "s-1" }), set: vi.fn() } as never)
    prismaMock.cart.findFirst.mockResolvedValue({ id: "cart-1" })
    prismaMock.variant.findUnique.mockResolvedValue({ id: "v-1", stock: 5 })
    prismaMock.cartItem.findUnique.mockResolvedValue({ quantity: 3 })

    const result = await addToCart("v-1", 4)

    expect(result).toEqual({ success: false, error: "Solo quedan 5 unidades disponibles" })
    expect(prismaMock.cartItem.upsert).not.toHaveBeenCalled()
  })

  it("permite agregar hasta exactamente el stock disponible", async () => {
    mockedSession.mockResolvedValue(null)
    mockedCookies.mockResolvedValue({ get: () => ({ value: "s-1" }), set: vi.fn() } as never)
    prismaMock.cart.findFirst.mockResolvedValue(null)
    prismaMock.cart.create.mockResolvedValue({ id: "cart-nuevo" })
    prismaMock.variant.findUnique.mockResolvedValue({ id: "v-1", stock: 5 })
    prismaMock.cartItem.findUnique.mockResolvedValue(null)
    prismaMock.cartItem.upsert.mockResolvedValue({})

    const result = await addToCart("v-1", 5)

    expect(result.success).toBe(true)
    expect(prismaMock.cartItem.upsert).toHaveBeenCalledWith({
      where: { cartId_variantId: { cartId: "cart-nuevo", variantId: "v-1" } },
      update: { quantity: { increment: 5 } },
      create: { cartId: "cart-nuevo", variantId: "v-1", quantity: 5 }
    })
  })
})

describe("removeFromCart", () => {
  it("elimina el item y refresca la página del carrito", async () => {
    mockedSession.mockResolvedValue({ user: { id: "user-1" } } as never)
    mockedCookies.mockResolvedValue({ get: () => ({ value: "s-1" }), set: vi.fn() } as never)
    prismaMock.cart.findFirst.mockResolvedValue({ id: "cart-1" })
    prismaMock.cartItem.deleteMany.mockResolvedValue({ count: 1 })

    const result = await removeFromCart("item-1")

    expect(result.success).toBe(true)
    expect(prismaMock.cartItem.deleteMany).toHaveBeenCalledWith({
      where: { id: "item-1", cartId: "cart-1" }
    })
  })

  it("falla con mensaje claro si el item no está en el carrito", async () => {
    mockedSession.mockResolvedValue(null)
    mockedCookies.mockResolvedValue({ get: () => ({ value: "s-1" }), set: vi.fn() } as never)
    prismaMock.cart.findFirst.mockResolvedValue({ id: "cart-1" })
    prismaMock.cartItem.deleteMany.mockResolvedValue({ count: 0 })

    const result = await removeFromCart("item-fantasma")

    expect(result).toEqual({ success: false, error: "El producto no está en tu carrito." })
  })
})
