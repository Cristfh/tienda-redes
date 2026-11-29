// lib/actions/admin.ts
"use server"

import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { revalidatePath } from "next/cache"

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