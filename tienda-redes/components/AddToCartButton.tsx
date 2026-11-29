// components/AddToCartButton.tsx
"use client"

import { useState } from "react"
import { addToCart } from "@/lib/actions/cart"

export function AddToCartButton({ variantId }: { variantId: string }) {
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleAdd = async () => {
    setIsLoading(true)
    setIsSuccess(false)
    
    const res = await addToCart(variantId)
    
    setIsLoading(false)
    if (res.success) {
      setIsSuccess(true)
      // Volver al estado normal después de 3 segundos
      setTimeout(() => setIsSuccess(false), 3000)
    } else {
      alert("Hubo un error al agregar el producto.")
    }
  }

  return (
    <button 
      onClick={handleAdd}
      disabled={isLoading}
      className={`mt-auto w-full py-4 rounded-lg font-bold text-lg transition-all shadow-lg ${
        isSuccess 
          ? "bg-green-600 text-white shadow-green-600/30" 
          : "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/30"
      } disabled:opacity-70`}
    >
      {isLoading ? "Agregando..." : isSuccess ? "¡Agregado con éxito! ✓" : "Agregar al carrito"}
    </button>
  )
}