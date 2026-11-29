import { describe, it, expect, vi, beforeEach } from "vitest"
import { processCheckout } from "@/lib/actions/checkout"
import { prismaMock } from "./setup"
import { getServerSession } from "next-auth"
import { cookies } from "next/headers"

const mockedSession = vi.mocked(getServerSession)
const mockedCookies = vi.mocked(cookies)

function makeItem(quantity: number, price: string) {
  return {
    quantity,
    variantId: "v" + Math.random(),
    variant: {
      price,
      name: "Variante",
      product: { name: "Producto" }
    }
  }
}

function makeCart(items: Array<ReturnType<typeof makeItem>>) {
  return { id: "cart-1", status: "active", items }
}

beforeEach(() => {
  vi.resetAllMocks()
  mockedCookies.mockResolvedValue({
    get: () => ({ value: "guest-123" }),
    set: vi.fn()
  } as never)
  prismaMock.$transaction.mockImplementation(async (fn: (tx: unknown) => Promise<unknown>) =>
    fn(prismaMock)
  )
})

describe("processCheckout — cálculo de montos", () => {
  it("calcula subtotal, IVA (7%) y total con redondeo correcto", async () => {
    // 3 x 10.55 = 31.65, 1 x 4.33 = 4.33 → subtotal 35.98; IVA 2.52; total 38.50
    const cart = makeCart([makeItem(3, "10.55"), makeItem(1, "4.33")])
    mockedSession.mockResolvedValue({ user: { id: "user-1", role: "CUSTOMER" } } as never)
    prismaMock.cart.findFirst.mockResolvedValue({ id: "cart-1" })
    prismaMock.cart.findUnique.mockResolvedValue(cart)
    prismaMock.order.create.mockResolvedValue({})
    prismaMock.variant.update.mockResolvedValue({})
    prismaMock.cartItem.deleteMany.mockResolvedValue({})
    prismaMock.cart.update.mockResolvedValue({})

    await processCheckout("CARD")

    const created = prismaMock.order.create.mock.calls[0][0].data
    const expectedSubtotal = 35.98
    const expectedTax = Math.round(expectedSubtotal * 0.07 * 100) / 100
    expect(created.subtotal).toBeCloseTo(expectedSubtotal, 3)
    expect(created.tax).toBeCloseTo(expectedTax, 3)
    expect(created.total).toBeCloseTo(
      Math.round((expectedSubtotal + expectedTax) * 100) / 100,
      3
    )
  })

  it("redondea el total a 2 decimales exactos", async () => {
    const cart = makeCart([makeItem(1, "9.999")])
    mockedSession.mockResolvedValue(null)
    prismaMock.cart.findFirst.mockResolvedValue({ id: "cart-1" })
    prismaMock.cart.findUnique.mockResolvedValue(cart)
    prismaMock.order.create.mockResolvedValue({})
    prismaMock.variant.update.mockResolvedValue({})
    prismaMock.cartItem.deleteMany.mockResolvedValue({})
    prismaMock.cart.update.mockResolvedValue({})

    await processCheckout("CASH")

    const created = prismaMock.order.create.mock.calls[0][0].data
    expect(Number(created.total)).toBe(10.7) // 9.999 + 0.69993 → 10.699 → 10.70
  })
})

describe("processCheckout — rechazo de carrito vacío", () => {
  it.each([
    ["carrito null", null],
    ["carrito sin items", makeCart([])]
  ])("rechaza cuando hay %s", async (_name, cart) => {
    mockedSession.mockResolvedValue({ user: { id: "user-1" } } as never)
    prismaMock.cart.findUnique.mockResolvedValue(cart as never)

    const result = await processCheckout("YAPPY")

    expect(result).toEqual({ success: false, error: "El carrito está vacío" })
    expect(prismaMock.order.create).not.toHaveBeenCalled()
  })
})

describe("processCheckout — descuento de stock", () => {
  it("decrementa el stock de cada variante dentro de la transacción", async () => {
    const items = [makeItem(2, "10.000"), makeItem(1, "5.000")]
    // fijar variantIds deterministas
    items[0].variantId = "v-a"
    items[1].variantId = "v-b"
    mockedSession.mockResolvedValue({ user: { id: "user-1" } } as never)
    prismaMock.cart.findFirst.mockResolvedValue({ id: "cart-1" })
    prismaMock.cart.findUnique.mockResolvedValue(makeCart(items))
    prismaMock.order.create.mockResolvedValue({})
    prismaMock.variant.update.mockResolvedValue({})
    prismaMock.cartItem.deleteMany.mockResolvedValue({})
    prismaMock.cart.update.mockResolvedValue({})

    await processCheckout("CARD")

    expect(prismaMock.variant.update).toHaveBeenCalledTimes(2)
    expect(prismaMock.variant.update).toHaveBeenCalledWith({
      where: { id: "v-a" },
      data: { stock: { decrement: 2 } }
    })
    expect(prismaMock.variant.update).toHaveBeenCalledWith({
      where: { id: "v-b" },
      data: { stock: { decrement: 1 } }
    })
  })

  it("vacía el carrito y lo marca como completed en la misma transacción", async () => {
    const cart = makeCart([makeItem(1, "10.000")])
    mockedSession.mockResolvedValue(null)
    prismaMock.cart.findFirst.mockResolvedValue({ id: "cart-1" })
    prismaMock.cart.findUnique.mockResolvedValue(cart)
    prismaMock.order.create.mockResolvedValue({})
    prismaMock.variant.update.mockResolvedValue({})
    prismaMock.cartItem.deleteMany.mockResolvedValue({})
    prismaMock.cart.update.mockResolvedValue({})

    const result = await processCheckout("CASH")

    expect(result.success).toBe(true)
    expect(prismaMock.cartItem.deleteMany).toHaveBeenCalledWith({ where: { cartId: "cart-1" } })
    expect(prismaMock.cart.update).toHaveBeenCalledWith({
      where: { id: "cart-1" },
      data: { status: "completed" }
    })
    // todo ocurrió dentro del callback de $transaction
    expect(prismaMock.$transaction).toHaveBeenCalled()
  })
})
