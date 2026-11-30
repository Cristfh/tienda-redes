// components/RemoveCartButton.tsx
"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { removeFromCart } from "@/lib/actions/cart"
import { Trash2 } from "lucide-react"

export function RemoveCartButton({ itemId }: { itemId: string }) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleRemove = async () => {
    if (!confirm("¿Estás seguro de que deseas eliminar este producto del carrito?")) return

    setIsDeleting(true)
    setErrorMessage("")

    try {
      const result = await removeFromCart(itemId)
      if (!result.success) {
        setErrorMessage(result.error)
        return
      }

      router.refresh()
    } catch (error) {
      console.error("Error al eliminar el producto del carrito:", error)
      setErrorMessage("No se pudo eliminar el producto. Inténtalo nuevamente.")
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="flex flex-col items-center sm:items-end">
      <button
        type="button"
        onClick={handleRemove}
        disabled={isDeleting}
        aria-label="Eliminar producto del carrito"
        className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full disabled:cursor-wait disabled:opacity-50"
        title="Eliminar producto"
      >
        <Trash2 className="w-5 h-5" />
      </button>
      {errorMessage && (
        <p role="alert" className="max-w-48 text-right text-xs text-red-600">
          {errorMessage}
        </p>
      )}
    </div>
  )
}