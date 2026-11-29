// components/CheckoutForm.tsx
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { processCheckout } from "@/lib/actions/checkout"
import { formatCurrency } from "@/lib/utils"
import { motion } from "framer-motion"
import { CreditCard, Smartphone, Banknote, Lock } from "lucide-react"

export function CheckoutForm({ total }: { total: number }) {
  const router = useRouter()
  const [method, setMethod] = useState<"CARD" | "CASH">("CARD")
  const [isProcessing, setIsProcessing] = useState(false)
  const [cardNumber, setCardNumber] = useState("")
  const [cardCvv, setCardCvv] = useState("")

  const isCardValid = cardNumber.replace(/\D/g, "").length === 16 && cardCvv.length === 3
  const canPay = method === "CASH" || (method === "CARD" && isCardValid)

  const handlePay = async () => {
    if (!canPay) return
    setIsProcessing(true)
    try {
      await new Promise(r => setTimeout(r, 1500))
      const result = await processCheckout(method)
      if (result.success) {
        try {
          router.replace(`/checkout/exito?order=${result.orderNumber}`)
        } catch (navError) {
          console.error(navError)
          setIsProcessing(false)
          alert("No se pudo redirigir a la confirmación.")
        }
      } else {
        alert(result.error)
        setIsProcessing(false)
      }
    } catch (error) {
      console.error(error)
      alert("Error inesperado.")
      setIsProcessing(false)
    } finally {
      // Seguridad: si la navegación no ocurrió, nunca dejar el botón bloqueado
      setTimeout(() => setIsProcessing(false), 3000)
    }
  }

  return (
    // 👇 AQUÍ ESTÁ EL NUEVO DEGRADADO MORADO 👇
    <div className="bg-linear-to-r from-slate-900 via-purple-900 to-slate-900 p-8 md:p-10 rounded-3xl shadow-2xl border border-purple-500/30">
      <h2 className="text-xl font-bold mb-8 text-white flex items-center gap-2">
        <Lock className="w-5 h-5 text-purple-400" /> Método de pago
      </h2>

      {/* Selector de métodos */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <button 
          onClick={() => setMethod("CARD")}
          className={`p-4 rounded-2xl flex flex-col items-center gap-2 transition-all duration-300 border-2 ${
            method === "CARD" 
              ? "bg-purple-500/20 border-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]" 
              : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
          }`}
        >
          <CreditCard className="w-6 h-6" />
          <span className="text-xs font-bold">Tarjeta</span>
        </button>
        
        <button 
          type="button"
          onClick={() => router.push("/checkout/yappy")}
          className="p-4 rounded-2xl flex flex-col items-center gap-2 transition-all duration-300 border-2 bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
        >
          <Smartphone className="w-6 h-6" />
          <span className="text-xs font-bold">Yappy</span>
        </button>
        
        <button 
          onClick={() => setMethod("CASH")}
          className={`p-4 rounded-2xl flex flex-col items-center gap-2 transition-all duration-300 border-2 ${
            method === "CASH" 
              ? "bg-purple-500/20 border-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]" 
              : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
          }`}
        >
          <Banknote className="w-6 h-6" />
          <span className="text-xs font-bold">Efectivo</span>
        </button>
      </div>

      {/* Formularios */}
      {method === "CARD" && (
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="4242 4242 4242 4242" 
            maxLength={19} 
            value={cardNumber} 
            onChange={(e) => setCardNumber(e.target.value.replace(/[^\d ]/g, ''))} 
            // 👇 Inputs con fondo semitransparente oscuro 👇
            className="w-full bg-black/40 border border-white/10 p-4 rounded-xl text-white placeholder-gray-500 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" 
          />
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="MM/AA" maxLength={5} className="w-full bg-black/40 border border-white/10 p-4 rounded-xl text-white placeholder-gray-500 outline-none focus:border-purple-500 transition-all" />
            <input 
              type="text" 
              placeholder="CVV" 
              maxLength={3} 
              value={cardCvv} 
              onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))} 
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl text-white placeholder-gray-500 outline-none focus:border-purple-500 transition-all" 
            />
          </div>
        </div>
      )}

      {method === "CASH" && (
        <div className="bg-purple-500/10 text-purple-200 p-5 rounded-xl text-sm border border-purple-500/20 flex gap-3">
          <Banknote className="w-5 h-5 shrink-0" />
          <p>Pagarás en efectivo al momento de recibir tu pedido. El repartidor llevará el cambio exacto.</p>
        </div>
      )}

      <motion.button 
        whileHover={{ scale: canPay ? 1.02 : 1 }}
        whileTap={{ scale: canPay ? 0.98 : 1 }}
        onClick={handlePay}
        disabled={isProcessing || !canPay}
        className="w-full mt-8 bg-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-purple-500 transition-all shadow-lg shadow-purple-600/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isProcessing ? (
           <>
             <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
             Procesando...
           </>
        ) : `Pagar ${formatCurrency(total)}`}
      </motion.button>
    </div>
  )
}