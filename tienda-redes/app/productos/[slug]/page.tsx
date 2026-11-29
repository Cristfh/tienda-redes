// app/productos/[slug]/page.tsx
import { Suspense } from "react"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"

import { ProductNav } from "@/components/ProductNav"
import { ProductDetailsClient } from "@/components/ProductDetailsClient"

async function ProductDetail({ paramsPromise }: { paramsPromise: Promise<{ slug: string }> }) {
  const { slug } = await paramsPromise

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { brand: true, variants: true },
  })

  if (!product) notFound()

  let imageUrl = "https://placehold.co/600x600/e5e7eb/6b7280?text=Sin+Imagen"
  if (Array.isArray(product.images) && product.images.length > 0) {
    imageUrl = String(product.images[0])
  }

  // Formateamos los datos para enviarlos seguros al Client Component
  const formattedProduct = {
    id: product.id,
    name: product.name,
    brandName: product.brand?.name || null,
    description: product.description || "Sin descripción disponible.",
    imageUrl,
  }

  const formattedVariants = product.variants.map(v => ({
    id: v.id,
    name: v.name,
    price: Number(v.price),
    stock: v.stock
  }))

  
  return (
    // 👇 AQUÍ PUSIMOS EL DEGRADADO VERDE Y AJUSTAMOS EL BORDE 👇
    <div 
  style={{ backgroundImage: 'linear-gradient(to right, #bbf7d0, #22c55e)' }}
  className="p-6 md:p-12 rounded-[2.5rem] shadow-2xl border border-green-300/50"
>
      <ProductDetailsClient product={formattedProduct} variants={formattedVariants} />
    </div>
  )
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
     <div className="min-h-screen bg-[#0a0f14] pt-28 pb-20">
      <main className="max-w-6xl mx-auto px-6">
        <ProductNav />
        
        <Suspense fallback={
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-pulse bg-white p-12 rounded-[2.5rem]">
            <div className="aspect-square bg-gray-100 rounded-4xl]"></div>
            <div className="space-y-6 pt-4">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-10 bg-gray-200 rounded w-3/4"></div>
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="h-32 bg-gray-200 rounded w-full"></div>
            </div>
          </div>
        }>
          <ProductDetail paramsPromise={params} />
        </Suspense>
      </main>
    </div>
  )
}