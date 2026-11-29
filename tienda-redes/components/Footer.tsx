// components/Footer.tsx
import Link from "next/link"
import { Headphones } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white/70 mt-auto py-12 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-serif text-white font-bold text-xl mb-4">Network Pro</h3>
          <p className="text-sm">Equipos y herramientas profesionales para tus redes de alto rendimiento.</p>
        </div>
        <div>
          <h3 className="font-bold text-white mb-4">Ayuda y Soporte</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-emerald-400 transition-colors">Preguntas Frecuentes (FAQ)</Link></li>
            <li><Link href="#" className="hover:text-emerald-400 transition-colors">Guía de compra y pagos</Link></li>
            <li><Link href="#" className="hover:text-emerald-400 transition-colors">Políticas de devolución</Link></li>
          </ul>
        </div>
        <div id="contacto">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <Headphones className="w-4 h-4" /> Contacto
          </h3>
          <p className="text-sm">WhatsApp: +507 6000-0000</p>
          <p className="text-sm">soporte@networkpro.com</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-white/10 text-center text-xs text-white/40">
        © 2026 Network Pro. Proyecto Universitario.
      </div>
    </footer>
  )
}