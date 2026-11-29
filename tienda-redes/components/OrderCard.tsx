// components/OrderCard.tsx
"use client"

import { motion } from "framer-motion"
import { formatCurrency } from "@/lib/utils"
import { Package, CheckCircle2, Clock } from "lucide-react"

interface OrderCardProps {
  order: {
    id: string
    orderNumber: string
    createdAt: string
    total: number
    status: string
    items: {
      id: string
      productName: string
      variantName: string
      quantity: number
      totalPrice: number
    }[]
  }
}

export function OrderCard({ order }: OrderCardProps) {
  const isPaid = order.status === "PAID"

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-linear-to-r from-red-800 via-yellow-600 to-yellow-500 border border-yellow-400/30 rounded-3xl overflow-hidden shadow-2xl hover:shadow-yellow-500/30 transition-all duration-300 group"
    >
      {/* Cabecera de la Orden */}
      <div className="bg-white/5 p-6 md:p-8 flex flex-wrap justify-between items-center gap-4 border-b border-emerald-500/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Package className="w-5 h-5 text-emerald-400" />
            <p className="font-bold text-white text-lg tracking-wide">{order.orderNumber}</p>
          </div>
          <p className="text-sm text-gray-400">
            {new Date(order.createdAt).toLocaleDateString('es-PA', { dateStyle: 'long' })}
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Total</p>
            <p className="font-black text-2xl text-white">{formatCurrency(order.total)}</p>
          </div>
          
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
            isPaid ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
          }`}>
            {isPaid ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
            {isPaid ? 'Pagado' : 'Pendiente'}
          </div>
        </div>
      </div>

      {/* Detalle de los Productos */}
      <div className="p-6 md:p-8">
        <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-4">Artículos comprados</p>
        <ul className="space-y-4">
          {order.items.map((item) => (
            <li key={item.id} className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 text-sm border-b border-white/5 pb-4 last:border-0 last:pb-0">
              <div className="flex items-start gap-3">
                <span className="bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded text-xs mt-0.5">
                  {item.quantity}x
                </span>
                <div>
                  <p className="font-medium text-gray-200">{item.productName}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{item.variantName}</p>
                </div>
              </div>
              <span className="font-medium text-gray-300 pl-9 sm:pl-0">{formatCurrency(item.totalPrice)}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}