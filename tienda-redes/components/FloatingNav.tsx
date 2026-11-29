// components/FloatingNav.tsx
"use client"

import { useRouter } from "next/navigation"

export function FloatingNav() {
  const router = useRouter()

  return (
    // Lo posicionamos arriba (top-24) y con un ancho máximo para que no se pegue a los bordes de la pantalla
    <div className="fixed top-24 left-0 right-0 max-w-6xl mx-auto px-6 flex justify-between pointer-events-none z-40">
      
      {/* Botón Atrás (Izquierda) */}
      <button 
        onClick={() => router.back()} 
        className="pointer-events-auto group relative px-4 py-2 font-bold text-gray-500 uppercase tracking-widest text-[11px] bg-white/60 backdrop-blur-md border border-gray-300 rounded-full transition-all duration-500 overflow-hidden hover:text-white hover:border-emerald-500 hover:scale-105 shadow-sm hover:shadow-emerald-500/30"
      >
        <span className="relative z-10 flex items-center gap-1.5">
          <span>←</span> Atrás
        </span>
        {/* Cortina verde más sutil */}
        <div className="absolute top-0 -left-8 w-0 h-full bg-emerald-500 skew-x-45 transition-all duration-500 -z-10 group-hover:w-[250%]" />
      </button>

      {/* Botón Adelante (Derecha) */}
      <button 
        onClick={() => router.forward()} 
        className="pointer-events-auto group relative px-4 py-2 font-bold text-gray-500 uppercase tracking-widest text-[11px] bg-white/60 backdrop-blur-md border border-gray-300 rounded-full transition-all duration-500 overflow-hidden hover:text-white hover:border-emerald-500 hover:scale-105 shadow-sm hover:shadow-emerald-500/30"
      >
        <span className="relative z-10 flex items-center gap-1.5">
          Adelante <span>→</span>
        </span>
        {/* Cortina verde más sutil */}
        <div className="absolute top-0 -left-8 w-0 h-full bg-emerald-500 skew-x-45 transition-all duration-500 -z-10 group-hover:w-[250%]" />
      </button>

    </div>
  )
}