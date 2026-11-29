// app/ofertas/page.tsx
import { Suspense } from "react"
import { prisma } from "@/lib/prisma"
import { ProductCard3D } from "@/components/ProductCard3D"
import Link from "next/link"
import { ArrowLeft, Tag } from "lucide-react"

async function OfferList() {
  const products = await prisma.product.findMany({
    where: { 
      isActive: true,
      variants: { some: { comparePrice: { not: null } } }
    },
    include: { brand: true, variants: true },
  })

  const validOffers = products.filter(p => {
    const v = p.variants[0]
    return v && v.comparePrice && Number(v.comparePrice) > Number(v.price)
  })

  if (validOffers.length === 0) {
    return (
      <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10">
        <Tag className="w-12 h-12 text-gray-600 mx-auto mb-4" />
        <p className="text-xl text-gray-400 font-serif mb-4">No hay ofertas disponibles en este momento.</p>
        <Link href="/productos" className="bg-white text-[#0a0f14] px-6 py-2 rounded-full font-bold hover:bg-gray-200 transition">
          Ver todo el catálogo
        </Link>
      </div>
    )
  }

  const plainProducts = validOffers.map(p => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    basePrice: Number(p.variants[0].price),
    comparePrice: Number(p.variants[0].comparePrice),
    images: p.images,
    brand: p.brand ? { name: p.brand.name } : null
  }))

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {plainProducts.map((product) => (
        <ProductCard3D key={product.id} product={product} />
      ))}
    </div>
  )
}

export default function OffersPage() {
  return (
    // 👇 Fondo oscuro aplicado
    <div className="min-h-screen bg-[#0a0f14] pt-12 pb-20">
      <main className="max-w-6xl mx-auto px-6">
        
        <Link href="/productos" className="inline-flex items-center gap-2 text-emerald-400 font-medium hover:text-emerald-300 mb-8 transition-colors mt-8">
          <ArrowLeft className="w-4 h-4" /> Volver al catálogo
        </Link>

        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-1.5 rounded-full text-sm font-bold mb-4">
            <Tag className="w-4 h-4" /> Ofertas Especiales
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Descuentos Exclusivos</h1>
          <p className="text-gray-400 text-lg">Aprovecha nuestros precios rebajados por tiempo limitado.</p>
        </div>

        <Suspense fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse bg-white/5 border border-white/10 rounded-2xl h-96"></div>
            ))}
          </div>
        }>
          <OfferList />
        </Suspense>
      </main>
    </div>
  )
}