import { Prisma } from "@prisma/client"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { prisma } from "@/lib/prisma"

const registrationSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre completo.").max(100),
  email: z.string().trim().email("Escribe un correo válido.").max(254).transform((email) => email.toLowerCase()),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres.").max(72)
})

export async function POST(request: Request) {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return Response.json({ error: "La solicitud no contiene datos válidos." }, { status: 400 })
  }

  const parsed = registrationSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Revisa los datos ingresados." }, { status: 400 })
  }

  if (Buffer.byteLength(parsed.data.password, "utf8") > 72) {
    return Response.json({ error: "La contraseña no puede superar 72 bytes." }, { status: 400 })
  }

  try {
    const passwordHash = await bcrypt.hash(parsed.data.password, 10)
    await prisma.user.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        passwordHash
      },
      select: { id: true }
    })

    return Response.json({ message: "Cuenta creada correctamente." }, { status: 201 })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return Response.json(
        { error: "Ya existe una cuenta con ese correo. Inicia sesión o usa otro correo." },
        { status: 409 }
      )
    }

    console.error("No se pudo crear la cuenta:", error)
    return Response.json({ error: "No se pudo crear la cuenta. Inténtalo más tarde." }, { status: 500 })
  }
}
