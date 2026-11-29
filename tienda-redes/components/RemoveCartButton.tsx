// components/RemoveCartButton.tsx
"use client"
import { useState } from "react"
import { removeFromCart } from "@/lib/actions/cart"
import { Trash2 } from "lucide-react"

export function RemoveCartButton({ itemId }: { itemId: string }) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleRemove = async () => {
    if (!confirm("¿Estás seguro de que deseas eliminar este producto del carrito?")) return;
    
    setIsDeleting(true)
    await removeFromCart(itemId)
    setIsDeleting(false)
  }

  return (
    <button 
      onClick={handleRemove} 
      disabled={isDeleting}
      className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full"
      title="Eliminar producto"
    >
      <Trash2 className="w-5 h-5" />
    </button>
  )
}