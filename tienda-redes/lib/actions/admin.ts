// lib/actions/admin.ts
"use server"

import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { revalidatePath } from "next/cache"
import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"

function safeFileName(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export async function updateProductImage(formData: FormData) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user?.role !== "ADMIN") {
      return { success: false, error: "No autorizado" }
    }

    const productId = String(formData.get("productId") || "").trim()
    const image = formData.get("image")
    if (!productId) {
      return { success: false, error: "Producto no válido" }
    }
    if (!(image instanceof File) || image.size === 0) {
      return { success: false, error: "Selecciona una imagen" }
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"]
    if (!allowedTypes.includes(image.type)) {
      return { success: false, error: "Formato no permitido. Usa JPG, PNG, WebP o AVIF." }
    }
    if (image.size > 5 * 1024 * 1024) {
      return { success: false, error: "La imagen no puede superar 5 MB" }
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { slug: true },
    })
    if (!product) {
      return { success: false, error: "El producto no existe" }
    }

    const extension = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/avif": "avif",
    }[image.type]
    const baseName = safeFileName(product.slug) || "producto"
    const fileName = `${baseName}-${Date.now()}.${extension}`
    const uploadsDirectory = path.join(process.cwd(), "public", "uploads")
    await mkdir(uploadsDirectory, { recursive: true })
    await writeFile(path.join(uploadsDirectory, fileName), Buffer.from(await image.arrayBuffer()))

    const imageUrl = `/uploads/${fileName}`
    await prisma.product.update({
      where: { id: productId },
      data: { images: [imageUrl] },
    })

    revalidatePath("/")
    revalidatePath("/productos")
    revalidatePath(`/productos/${product.slug}`)
    revalidatePath("/ofertas")
    revalidatePath("/admin/productos")

    return { success: true, imageUrl }
  } catch (error) {
    console.error("Error al actualizar la imagen del producto:", error)
    return { success: false, error: "No se pudo guardar la imagen" }
  }
}

export async function deleteOrder(orderId: string) {
  try {
    // 1. Verificamos que sea el administrador
    const session = await getServerSession(authOptions)
    if (!session || session.user?.role !== "ADMIN") {
      return { success: false, error: "No autorizado" }
    }

    // 2. Eliminamos la orden (Prisma borrará en cascada los OrderItems y Payments)
    await prisma.order.delete({
      where: { id: orderId }
    })

    // 3. Refrescamos la página del admin para que desaparezca de la tabla
    revalidatePath("/admin")
    
    return { success: true }
  } catch (error) {
    console.error("Error al eliminar la orden:", error)
    return { success: false, error: "No se pudo eliminar la orden" }
  }
}