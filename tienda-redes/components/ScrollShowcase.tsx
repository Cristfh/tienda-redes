// components/ScrollShowcase.tsx
"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"

export function ScrollShowcase() {
  const containerRef = useRef<HTMLDivElement>(null)

  // Escuchamos el progreso del scroll dentro de este contenedor específico
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Transformamos el progreso del scroll (0 a 1) en valores visuales
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.3]) // Hace zoom del 100% al 130%
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]) // Se desvanece al final
  const textY = useTransform(scrollYProgress, [0, 1], [0, -150]) // El texto sube más rápido
  const textOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6], [1, 1, 0]) // El texto desaparece primero

  return (
    <div ref={containerRef} className="relative h-[200vh] bg-black">
      {/* Contenedor Sticky: Se queda en la pantalla mientras dura el scroll */}
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        
        {/* Imagen de fondo animada */}
        <motion.div 
          style={{ scale, opacity }} 
          className="absolute inset-0 w-full h-full"
        >
          {/* Imagen de un servidor de red de Unsplash */}
          <Image
            src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop"
            alt="Servidores de red"
            fill
            sizes="100vw"
            unoptimized
            className="object-cover opacity-60"
          />
          {/* Un gradiente oscuro para que el texto resalte */}
          <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/50 to-black/80"></div>
        </motion.div>

        {/* Texto que se mueve */}
        <motion.div 
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 text-center px-4"
        >
          <h2 className="font-serif text-5xl md:text-7xl text-white font-bold mb-6">
            Infraestructura <br/> <span className="italic text-gray-300">de clase mundial.</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Desde pequeños negocios hasta centros de datos. Encuentra el equipo exacto que necesitas para mantenerte siempre conectado.
          </p>
        </motion.div>

      </div>
    </div>
  )
}