import { vi, beforeEach } from "vitest"

// Mocks compartidos para todos los tests de server actions
vi.mock("next-auth", () => ({
  getServerSession: vi.fn()
}))

vi.mock("@/app/api/auth/[...nextauth]/route", () => ({
  authOptions: {}
}))

vi.mock("next/headers", () => ({
  cookies: vi.fn()
}))

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn()
}))

// Cliente Prisma mockeado con encadenamiento simple
export const prismaMock = {
  user: {
    create: vi.fn()
  },
  cart: {
    findFirst: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn()
  },
  cartItem: {
    findUnique: vi.fn(),
    upsert: vi.fn(),
    deleteMany: vi.fn()
  },
  variant: {
    findUnique: vi.fn(),
    update: vi.fn()
  },
  order: {
    create: vi.fn()
  },
  $transaction: vi.fn()
}

vi.mock("@/lib/prisma", () => ({
  prisma: prismaMock
}))

// Configuración de $transaction: ejecuta el callback con el propio mock
beforeEach(() => {
  prismaMock.$transaction.mockImplementation(async (fn: (tx: unknown) => Promise<unknown>) =>
    fn(prismaMock)
  )
})
