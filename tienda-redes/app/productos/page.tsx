// app/productos/page.tsx
import { Suspense } from "react"
import { prisma } from "@/lib/prisma"
import { ProductCard3D } from "@/components/ProductCard3D"
import { ProductNav } from "@/components/ProductNav"

async function ProductList() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    include: { brand: true },
  })

  if (products.length === 0) {
    return (
      <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10">
        <p className="text-gray-400">No hay productos registrados aún.</p>
      </div>
    )
  }

  const plainProducts = products.map(p => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    basePrice: Number(p.basePrice),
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

export default function ProductsPage() {
  return (
    // 👇 Fondo oscuro aplicado
    <div className="min-h-screen bg-[#0a0f14] pt-12 pb-20">
      <main className="max-w-6xl mx-auto px-6">
        <ProductNav />

        <div className="mb-12 text-center mt-8">
          {/* 👇 Textos en blanco y gris claro */}
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Nuestro Catálogo</h1>
          <p className="text-gray-400 text-lg">Equipos de alto rendimiento para tu red.</p>
        </div>

        <Suspense fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse bg-white/5 border border-white/10 rounded-2xl h-96"></div>
            ))}
          </div>
        }>
          <ProductList />
        </Suspense>
      </main>
    </div>
  )
}