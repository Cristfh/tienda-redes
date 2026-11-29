// components/DeleteOrderButton.tsx
"use client"

import { useState } from "react"
import { Trash2 } from "lucide-react"
import { deleteOrder } from "@/lib/actions/admin"
import { useRouter } from "next/navigation"

export function DeleteOrderButton({ orderId }: { orderId: string }) {
  const [isDeleting, setIsDeleting] = useState(false)
  const router = useRouter()

  const handleDelete = async () => {
    // Confirmación para evitar accidentes
    if (!confirm("¿Estás seguro de eliminar este pedido? Esta acción no se puede deshacer.")) return

    setIsDeleting(true)
    const res = await deleteOrder(orderId)
    
    if (res.success) {
      router.refresh() // Recargamos los datos de la página
    } else {
      alert(res.error)
      setIsDeleting(false)
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50"
      title="Eliminar pedido"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  )
}