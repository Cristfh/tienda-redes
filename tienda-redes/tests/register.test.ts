import { beforeEach, describe, expect, it, vi } from "vitest"
import { POST } from "@/app/api/auth/register/route"
import { prismaMock } from "./setup"

beforeEach(() => {
  vi.resetAllMocks()
})

describe("POST /api/auth/register", () => {
  it("crea una cuenta con correo normalizado y no acepta roles desde el cliente", async () => {
    prismaMock.user.create.mockResolvedValue({ id: "user-1" })
    const request = new Request("http://localhost/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "  Ana Pérez  ",
        email: "  ANA@EXAMPLE.COM ",
        password: "password-segura-123",
        role: "ADMIN"
      })
    })

    const response = await POST(request)

    expect(response.status).toBe(201)
    expect(prismaMock.user.create).toHaveBeenCalledOnce()
    const [createArgs] = prismaMock.user.create.mock.calls[0]
    expect(createArgs.data).toMatchObject({
      name: "Ana Pérez",
      email: "ana@example.com"
    })
    expect(createArgs.data.passwordHash).not.toBe("password-segura-123")
    expect(createArgs.data).not.toHaveProperty("role")
  })

  it("rechaza contraseñas demasiado cortas sin escribir en la base de datos", async () => {
    const request = new Request("http://localhost/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Ana Pérez",
        email: "ana@example.com",
        password: "123"
      })
    })

    const response = await POST(request)

    expect(response.status).toBe(400)
    expect(prismaMock.user.create).not.toHaveBeenCalled()
  })
})
