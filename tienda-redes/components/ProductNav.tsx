// components/ProductNav.tsx
"use client"

import { useRouter } from "next/navigation"

export function ProductNav() {
  const router = useRouter()

  return (
    <div className="flex justify-between items-center w-full mb-6">
      {/* Botón Atrás */}
      <button 
        onClick={() => router.back()} 
        className="group relative px-4 py-2 font-bold text-gray-500 uppercase tracking-widest text-[11px] bg-white/60 backdrop-blur-md border border-gray-300 rounded-full transition-all duration-500 overflow-hidden hover:text-white hover:border-emerald-500 hover:scale-105 shadow-sm hover:shadow-emerald-500/30"
      >
        <span className="relative z-10 flex items-center gap-1.5">
          <span>←</span> Atrás
        </span>
        <div className="absolute top-0 -left-8 w-0 h-full bg-emerald-500 skew-x-45 transition-all duration-500 -z-10 group-hover:w-[250%]" />
      </button>

      {/* Botón Adelante */}
      <button 
        onClick={() => router.forward()} 
        className="group relative px-4 py-2 font-bold text-gray-500 uppercase tracking-widest text-[11px] bg-white/60 backdrop-blur-md border border-gray-300 rounded-full transition-all duration-500 overflow-hidden hover:text-white hover:border-emerald-500 hover:scale-105 shadow-sm hover:shadow-emerald-500/30"
      >
        <span className="relative z-10 flex items-center gap-1.5">
          Adelante <span>→</span>
        </span>
        <div className="absolute top-0 -left-8 w-0 h-full bg-emerald-500 skew-x-45 transition-all duration-500 -z-10 group-hover:w-[250%]" />
      </button>
    </div>
  )
}