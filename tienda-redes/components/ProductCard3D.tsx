// components/ProductCard3D.tsx
"use client"

import Link from "next/link"
import { formatCurrency } from "@/lib/utils"
import { Prisma } from "@prisma/client"

interface ProductCard3DProps {
  product: {
    id: string
    name: string
    slug: string
    basePrice: number
    comparePrice?: number | null
    images: Prisma.JsonValue
    brand?: { name: string } | null
  }
}

export function ProductCard3D({ product }: ProductCard3DProps) {
  let imageUrl = "https://placehold.co/600x600/e5e7eb/6b7280?text=Sin+Imagen"
  if (Array.isArray(product.images) && product.images.length > 0) {
    imageUrl = String(product.images[0])
  }

  const hasDiscount = product.comparePrice && product.comparePrice > product.basePrice
  const discountPercent = hasDiscount 
    ? Math.round(((product.comparePrice! - product.basePrice) / product.comparePrice!) * 100) 
    : 0

  return (
    <div className="perspective-[1000px] group w-full h-full">
      <Link href={`/productos/${product.slug}`} className="block h-full">
        {/* 👇 AQUÍ APLICAMOS TU DEGRADADO VERDE 👇 */}
        <div className="relative bg-linear-to-r from-green-500 to-green-700 border border-green-400/30 rounded-2xl flex flex-col h-105 transition-all duration-500 ease-out transform-3d group-hover:transform-[rotate3d(0.5,1,0,15deg)] shadow-lg group-hover:shadow-[0_20px_50px_rgba(34,197,94,0.3)]">
          
          {hasDiscount && (
            <div className="absolute -top-3 -right-3 z-30 bg-red-600 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg transform-[translateZ(80px)] border border-red-400">
              -{discountPercent}% Oferta
            </div>
          )}

          <div className="relative m-3 rounded-xl overflow-hidden aspect-4/3 bg-green-800/40 transform-[translateZ(30px)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={product.name}
              className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>

          {/* 👇 Fondo inferior semi-oscuro para que el texto resalte 👇 */}
          <div className="p-5 flex flex-col grow bg-linear-to-b from-transparent to-green-900/80 rounded-b-2xl transform-[translateZ(40px)]">
            {product.brand && (
              <span className="text-[10px] text-green-200 font-bold uppercase tracking-widest mb-1 drop-shadow-md">
                {product.brand.name}
              </span>
            )}
            
            <h3 className="text-lg font-bold text-white line-clamp-2 mb-2 font-serif group-hover:text-green-100 transition-colors drop-shadow-md">
              {product.name}
            </h3>
            
            <div className="mt-auto pt-4 flex items-end justify-between border-t border-white/20">
              <div className="flex flex-col">
                {hasDiscount && (
                  <span className="text-xs text-green-200/70 line-through">
                    {formatCurrency(product.comparePrice!)}
                  </span>
                )}
                {/* 👇 Precio en Amarillo si hay oferta, Blanco si no 👇 */}
                <p className={`text-xl font-black drop-shadow-md ${hasDiscount ? 'text-yellow-300' : 'text-white'}`}>
                  {formatCurrency(product.basePrice)}
                </p>
              </div>
              
              <div className="bg-white/20 text-white w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-green-800 transition-colors duration-300 transform-[translateZ(20px)] backdrop-blur-sm">
                →
              </div>
            </div>
          </div>

        </div>
      </Link>
    </div>
  )
}