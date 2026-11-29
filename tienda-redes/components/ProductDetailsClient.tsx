// components/ProductDetailsClient.tsx
"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { AddToCartButton } from "./AddToCartButton"
import { formatCurrency } from "@/lib/utils"
import { ShieldCheck, Truck, RefreshCcw } from "lucide-react"

interface Variant {
  id: string
  name: string
  price: number
  stock: number
}

interface ProductDetailsClientProps {
  product: {
    id: string
    name: string
    brandName: string | null
    description: string
    imageUrl: string
  }
  variants: Variant[]
}

export function ProductDetailsClient({ product, variants }: ProductDetailsClientProps) {
  const [selectedVariant, setSelectedVariant] = useState<Variant>(variants[0])

  return (
    // 👇 Cambiamos a grid-cols-12 para controlar mejor el tamaño de la imagen
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
      
      {/* IMAGEN (Ocupa 5 columnas de 12) - Más pequeña y con efecto cristal */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="relative aspect-square bg-white/40 backdrop-blur-md rounded-4xl overflow-hidden border border-white/50 shadow-xl group md:col-span-5"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out mix-blend-multiply"
        />
      </motion.div>

      {/* DETALLES (Ocupa 7 columnas de 12) */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-col pt-4 md:col-span-7"
      >
        {product.brandName && (
          <span className="text-sm text-emerald-900 font-bold uppercase tracking-widest mb-2 bg-white/30 w-fit px-3 py-1 rounded-full">
            {product.brandName}
          </span>
        )}
        
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-green-950 mb-4 leading-tight">
          {product.name}
        </h1>
        
        <div className="mb-6 bg-white/40 w-fit px-6 py-2 rounded-2xl border border-white/50 backdrop-blur-sm">
          <p className="text-4xl font-black text-green-900">
            {formatCurrency(selectedVariant.price)}
          </p>
        </div>

        <p className="text-green-900 mb-8 leading-relaxed text-lg font-medium opacity-80">
          {product.description}
        </p>

        {/* SELECTOR DE VARIANTES */}
        {variants.length > 0 && (
          <div className="mb-8">
            <div className="flex justify-between items-end mb-3">
              <h3 className="text-sm font-bold text-green-950 uppercase tracking-wider">Opciones disponibles</h3>
              <span className="text-sm text-green-800 font-bold bg-green-100 px-3 py-1 rounded-full">
                {selectedVariant.stock > 0 ? `${selectedVariant.stock} en stock` : 'Agotado'}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {variants.map((variant) => {
                const isSelected = selectedVariant.id === variant.id
                return (
                  <button 
                    key={variant.id} 
                    onClick={() => setSelectedVariant(variant)}
                    className={`relative px-6 py-3 rounded-xl border-2 text-sm font-bold transition-all duration-300 overflow-hidden ${
                      isSelected 
                        ? "border-green-900 bg-green-900 text-white shadow-lg" 
                        : "border-white/50 bg-white/40 text-green-900 hover:bg-white/60"
                    }`}
                  >
                    {variant.name}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* BOTÓN DE AGREGAR Y GARANTÍAS */}
        <div className="mt-auto pt-6 border-t border-green-600/30">
          {selectedVariant.stock > 0 ? (
            <AddToCartButton variantId={selectedVariant.id} />
          ) : (
             <button disabled className="w-full bg-green-800/50 text-white py-4 rounded-xl font-bold text-lg cursor-not-allowed">
               Producto Agotado
             </button>
          )}

          {/* Beneficios */}
          <div className="grid grid-cols-3 gap-4 mt-8 bg-white/20 p-4 rounded-2xl backdrop-blur-sm border border-white/30">
            <div className="flex flex-col items-center text-center gap-2">
              <Truck className="w-6 h-6 text-green-900" />
              <span className="text-xs text-green-900 font-bold">Envío Rápido</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2 border-x border-green-600/20">
              <ShieldCheck className="w-6 h-6 text-green-900" />
              <span className="text-xs text-green-900 font-bold">Garantía 1 Año</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RefreshCcw className="w-6 h-6 text-green-900" />
              <span className="text-xs text-green-900 font-bold">Devolución 30d</span>
            </div>
          </div>
        </div>

      </motion.div>
    </div>
  )
}