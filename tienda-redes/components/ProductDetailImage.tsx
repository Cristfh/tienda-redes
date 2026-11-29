// components/ProductDetailImage.tsx
"use client"

import { motion } from "framer-motion"

export function ProductDetailImage({ id, src, alt }: { id: string, src: string, alt: string }) {
  return (
    <motion.div 
      // 👇 EL MISMO LAYOUT ID QUE EN LA TARJETA
      layoutId={`product-image-${id}`}
      className="aspect-square bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="object-cover w-full h-full"
      />
    </motion.div>
  )
}
