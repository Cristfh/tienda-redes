// components/ProductCard.tsx
"use client"

import Link from "next/link"
import { formatCurrency } from "@/lib/utils"
import { motion } from "framer-motion"
import { Prisma } from "@prisma/client" // 👈 1. Importamos Prisma para el tipo de imagen

interface ProductCardProps {
  product: {
    id: string
    name: string
    slug: string
    basePrice: number
    comparePrice?: number | null
    images: Prisma.JsonValue // 👈 2. Cambiamos 'any' por el tipo real de Prisma
    brand?: { name: string } | null
  }
}

export function ProductCard({ product }: ProductCardProps) {
  let imageUrl = "https://placehold.co/600x600/e5e7eb/6b7280?text=Sin+Imagen"
  if (Array.isArray(product.images) && product.images.length > 0) {
    imageUrl = String(product.images[0])
  }

  const hasDiscount = product.comparePrice && product.comparePrice > product.basePrice
  const discountPercent = hasDiscount 
    ? Math.round(((product.comparePrice! - product.basePrice) / product.comparePrice!) * 100) 
    : 0

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col border border-gray-100 relative"
    >
      {hasDiscount && (
        <div className="absolute top-6 left-6 z-20 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
          -{discountPercent}% Oferta
        </div>
      )}

      {/* 👇 3. Cambiamos aspect-[4/3] por aspect-4/3 para quitar la advertencia amarilla */}
      <div className="relative aspect-4/3 bg-gray-50 overflow-hidden m-3 rounded-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
        />
      </div>

      <div className="p-6 flex flex-col grow">
        {product.brand && (
          <span className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-2">
            {product.brand.name}
          </span>
        )}
        <Link href={`/productos/${product.slug}`} className="hover:text-orange-500 transition-colors">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 mb-4 font-serif">
            {product.name}
          </h3>
        </Link>
        
        <div className="mt-auto pt-4 flex items-end justify-between border-t border-gray-100">
          <div className="flex flex-col">
            {hasDiscount && (
              <span className="text-sm text-gray-400 line-through">
                {formatCurrency(product.comparePrice!)}
              </span>
            )}
            <p className={`text-2xl font-black ${hasDiscount ? 'text-red-600' : 'text-gray-900'}`}>
              {formatCurrency(product.basePrice)}
            </p>
          </div>
          
          <div className="bg-gray-100 text-gray-900 font-bold w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-[#1a1a1a] group-hover:text-white transition-colors duration-300">
            →
          </div>
        </div>
      </div>
    </motion.div>
  )
}