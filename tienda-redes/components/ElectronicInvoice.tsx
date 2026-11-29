// components/ElectronicInvoice.tsx
"use client"

import { formatCurrency } from "@/lib/utils"
import Link from "next/link"
import { CheckCircle2, Printer, ArrowLeft, Box } from "lucide-react"
import { motion } from "framer-motion"

interface InvoiceProps {
  order: {
    id: string
    orderNumber: string
    createdAt: string
    subtotal: number
    tax: number
    total: number
    paymentMethod: string
    items: {
      id: string
      productName: string
      quantity: number
      totalPrice: number
    }[]
  }
}

export function ElectronicInvoice({ order }: InvoiceProps) {
  return (
    <div className="flex flex-col items-center w-full perspective-[1000px]">
      
      {/* Ícono de éxito fuera de la tarjeta */}
      <div className="bg-purple-500/20 border border-purple-500/50 p-4 rounded-full mb-6">
        <CheckCircle2 className="w-12 h-12 text-purple-400" />
      </div>
      
      <h1 className="text-3xl font-serif text-white mb-2 text-center">¡Pago Exitoso!</h1>
      <p className="text-gray-400 text-sm mb-10 text-center">Aquí tienes tu comprobante digital.</p>

      {/* EL TICKET 3D */}
      <motion.div 
        initial={{ rotateX: 20, opacity: 0, y: 50 }}
        animate={{ rotateX: 0, opacity: 1, y: 0 }}
        whileHover={{ rotateX: 5, rotateY: -5, scale: 1.02 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md shadow-2xl transition-all duration-300 group"
      >
        {/* MITAD SUPERIOR (MAIN) */}
        <div className="ticket-main relative p-8 overflow-hidden">
          {/* Rejilla de fondo futurista */}
          <div className="ticket-grid absolute inset-0 opacity-50 pointer-events-none"></div>

          <div className="relative z-10">
            {/* Cabecera */}
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-2">
                <Box className="w-6 h-6 text-purple-500 fill-purple-500/20" />
                <span className="font-black text-white tracking-tighter text-xl uppercase">Network Pro</span>
              </div>
              <span className="text-[10px] text-purple-400 border border-purple-500/50 px-3 py-1 rounded-full uppercase tracking-widest font-bold">
                Recibo Oficial
              </span>
            </div>

            {/* Orden y Fecha */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Orden</p>
                <p className="font-mono font-bold text-white text-sm">{order.orderNumber}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Fecha</p>
                <p className="font-mono font-bold text-white text-sm">{new Date(order.createdAt).toLocaleDateString('es-PA')}</p>
              </div>
            </div>

            {/* Items */}
            <div className="mb-6 border-t border-white/10 pt-4">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-3">Artículos</p>
              <ul className="space-y-3">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between items-start text-sm">
                    <div className="flex gap-2">
                      <span className="text-purple-400 font-bold">{item.quantity}x</span>
                      <span className="text-gray-300">{item.productName}</span>
                    </div>
                    <span className="text-gray-400 font-mono">{formatCurrency(item.totalPrice)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Totales */}
            <div className="border-t border-white/10 pt-4 space-y-2 text-sm mb-4">
              <div className="flex justify-between text-gray-400 font-mono">
                <span>Subtotal</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-400 font-mono">
                <span>ITBMS (7%)</span>
                <span>{formatCurrency(order.tax)}</span>
              </div>
              <div className="flex justify-between font-black text-xl text-white pt-2">
                <span>Total</span>
                <span className="text-purple-400">{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* LÍNEA DE TROQUELADO (PERFORACIÓN) */}
        <div className="relative h-0 w-full border-t-2 border-dashed border-white/20 z-20"></div>

        {/* MITAD INFERIOR (STUB) */}
        <div className="ticket-stub p-8 relative">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Método de Pago</p>
              <p className="font-bold text-white">{order.paymentMethod}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">Pagado</p>
              <p className="text-[10px] text-gray-500 font-mono mt-1">ID: {order.id.slice(-6).toUpperCase()}</p>
            </div>
          </div>

          {/* Código de Barras Falso */}
          <div className="mb-8 opacity-80">
             <div className="w-full h-10 bg-[repeating-linear-gradient(90deg,#fff_0,#fff_2px,transparent_2px,transparent_4px,#fff_4px,#fff_5px,transparent_5px,transparent_8px,#fff_8px,#fff_12px)]"></div>
             <p className="text-center font-mono text-[10px] text-gray-500 tracking-[0.3em] mt-2">{order.orderNumber}</p>
          </div>

          {/* Botones (Los que te gustaban, adaptados al tema oscuro) */}
          <div className="flex gap-3">
            <button 
              onClick={() => window.print()} 
              className="flex-1 bg-transparent border border-white/20 text-white py-3 rounded-xl font-bold hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-sm"
            >
              <Printer className="w-4 h-4" /> Imprimir
            </button>
            <Link 
              href="/productos" 
              className="flex-1 bg-purple-600 text-white py-3 rounded-xl font-bold hover:bg-purple-500 transition-colors flex items-center justify-center gap-2 text-sm shadow-lg shadow-purple-600/30"
            >
              <ArrowLeft className="w-4 h-4" /> Tienda
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}