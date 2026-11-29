import { Suspense } from "react"
import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { ProductCard3D } from "@/components/ProductCard3D"
import { ScrollShowcase } from "@/components/ScrollShowcase"
import { AboutUs } from "@/components/AboutUs"
import { HomepageQrButton } from "@/components/HomepageQrButton"
import { ArrowRight } from "lucide-react"

// 👇 1. Componente para cargar los productos destacados desde Neon
async function FeaturedProducts() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    take: 3, // Solo traemos 3 productos
    include: { brand: true },
    orderBy: { createdAt: "desc" } // Los más nuevos primero
  })

  if (products.length === 0) return null;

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

// 👇 2. Componente del carrusel de marcas
function BrandMarquee() {
  const brands = ["CISCO", "TP-LINK", "UBIQUITI", "MIKROTIK", "NETGEAR", "HUAWEI"]
  
  return (
    <div className="bg-[#0a0f14] border-y border-white/5 py-8 overflow-hidden">
      <div className="flex w-max animate-[marquee_20s_linear_infinite]">
        {/* Duplicamos la lista para que el scroll sea infinito */}
        {[...brands, ...brands].map((brand, i) => (
          <span key={i} className="mx-12 text-2xl font-serif font-bold text-gray-600 tracking-widest uppercase">
            {brand}
          </span>
        ))}
      </div>
    </div>
  )
}

// 👇 3. La página principal completa
export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f2eb]">
      
            {/* HERO SECTION */}
      <section className="relative h-screen flex flex-col justify-center px-6 md:px-20 pt-24 pb-8 bg-[#0a0f14]">
        
        {/* Contenedor de la imagen con Z-index corregido */}
        <div className="absolute top-24 bottom-6 left-4 right-4 md:left-8 md:right-8 rounded-4xl overflow-hidden z-0 shadow-2xl bg-emerald-950">
          
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
            alt="Fondo" 
            className="w-full h-full object-cover opacity-60"
          />

          {/* 👇 CAPA OSCURA PARA QUE EL TEXTO SIEMPRE SE LEA 👇 */}
          <div className="absolute inset-0 bg-linear-to-t from-[#0a0f14] via-[#0a0f14]/60 to-transparent"></div>
        </div>

        {/* Contenedor del texto (Z-index más alto para que esté encima de la imagen) */}
        <div className="relative z-10 max-w-4xl text-white mt-auto mb-10">
          <p className="text-sm tracking-[0.2em] uppercase mb-6 font-bold text-emerald-400 drop-shadow-md">
            Redes — Hardware — Conectividad
          </p>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-8 drop-shadow-2xl">
            Conecta tu mundo <br />
            <span className="italic text-gray-300">Sin límites.</span>
          </h1>
          
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/productos" className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-all hover:scale-105 flex items-center gap-3 shadow-xl">
              Explorar Catálogo
              <span className="bg-black text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">→</span>
            </Link>
            <Link href="/ofertas" className="text-white font-medium hover:text-emerald-400 transition-colors flex items-center gap-2">
              Ver ofertas <ArrowRight className="w-4 h-4" />
            </Link>
            <HomepageQrButton />
            <p className="text-sm text-gray-300 max-w-50 leading-tight border-l border-white/30 pl-4">
              Equipos de alto rendimiento para infraestructuras exigentes.
            </p>
          </div>
        </div>
      </section>
      {/* CARRUSEL DE MARCAS */}
      <BrandMarquee />

      {/* PRODUCTOS DESTACADOS */}
      <section className="bg-[#0a0f14] py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-2">Lo más vendido</h2>
              <p className="text-gray-400">Equipos recomendados por nuestros expertos.</p>
            </div>
            <Link href="/productos" className="hidden md:flex items-center gap-2 text-emerald-400 font-medium hover:text-emerald-300 transition-colors">
              Ver todos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <Suspense fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse bg-white/5 border border-white/10 rounded-2xl h-96"></div>
              ))}
            </div>
          }>
            <FeaturedProducts />
          </Suspense>
        </div>
      </section>

      {/* EFECTO SCROLL CINEMATOGRÁFICO */}
      <ScrollShowcase />

      {/* LISTA MINIMALISTA */}
      <section className="max-w-5xl mx-auto px-6 py-24 bg-[#f5f2eb]">
        <div className="border-t border-gray-300">
          <div className="flex flex-col md:flex-row justify-between py-8 border-b border-gray-300 group hover:bg-black/5 transition-colors px-4 rounded-xl cursor-default">
            <span className="text-gray-500 text-sm md:w-1/4 mb-2 md:mb-0 font-bold uppercase tracking-widest">Equipamiento</span>
            <span className="font-bold text-lg md:w-2/4 text-gray-900">Switches · Routers · Access Points</span>
            <span className="text-orange-500 text-2xl md:w-1/4 text-right">•</span>
          </div>
          <div className="flex flex-col md:flex-row justify-between py-8 border-b border-gray-300 group hover:bg-black/5 transition-colors px-4 rounded-xl cursor-default">
            <span className="text-gray-500 text-sm md:w-1/4 mb-2 md:mb-0 font-bold uppercase tracking-widest">Pagos</span>
            <span className="font-bold text-lg md:w-2/4 text-gray-900">Yappy · Tarjeta · Efectivo</span>
            <span className="text-orange-500 text-2xl md:w-1/4 text-right">•</span>
          </div>
          <div className="flex flex-col md:flex-row justify-between py-8 border-b border-gray-300 group hover:bg-black/5 transition-colors px-4 rounded-xl cursor-default">
            <span className="text-gray-500 text-sm md:w-1/4 mb-2 md:mb-0 font-bold uppercase tracking-widest">Soporte</span>
            <span className="font-bold text-lg md:w-2/4 text-gray-900">Asesoría técnica · Garantía</span>
            <span className="text-orange-500 text-2xl md:w-1/4 text-right">•</span>
          </div>
        </div>
      </section>

      {/* ACERCA DE NOSOTROS */}
      <AboutUs />

    </main>
  )
}