// components/AboutUs.tsx
"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function AboutUs() {
  return (
    <section className="bg-[#1a1a1a] py-24 px-6 relative overflow-hidden">
      {/* Resplandor verde de fondo para darle ambiente */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-100 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Lado Izquierdo: Texto */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-emerald-500"></span>
              <span className="text-emerald-400 text-sm font-bold tracking-[0.2em] uppercase">Acerca de Nosotros</span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl text-white font-bold leading-tight mb-6">
              Redefiniendo la <br />
              <span className="italic text-gray-400">conectividad moderna.</span>
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              En <strong className="text-white">Network Pro</strong>, no solo vendemos equipos; construimos el puente hacia el futuro digital. Somos especialistas en infraestructura de red, ofreciendo desde switches de alto rendimiento hasta soluciones completas para empresas y entusiastas.
            </p>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              Nacimos con la misión de democratizar la tecnología de nivel empresarial, garantizando que cada conexión sea rápida, segura y, sobre todo, sin límites.
            </p>

            {/* Estadísticas (Le da un toque muy profesional) */}
            <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-black text-white mb-1">99.9%</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Uptime</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white mb-1">+500</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Clientes</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white mb-1">24/7</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Soporte</p>
              </div>
            </div>
          </motion.div>

          {/* Lado Derecho: Imagen con efecto de superposición */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-4/5 rounded-4xl overflow-hidden border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1000&auto=format&fit=crop" 
                alt="Equipo de trabajo Network Pro" 
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            
            {/* Tarjeta flotante de Glassmorphism */}
            <div className="absolute -bottom-6 -left-6 md:-left-12 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl max-w-62.5 shadow-2xl">
              <p className="text-emerald-400 text-4xl mb-2">🛜</p>
              <p className="text-white font-bold text-lg leading-tight mb-1">Calidad Garantizada</p>
              <p className="text-gray-400 text-xs">Solo trabajamos con las mejores marcas del mercado.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}