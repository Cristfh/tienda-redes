// components/Navbar.tsx
"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import { Home, Box, Tag, ShoppingCart, User, LayoutDashboard } from "lucide-react" // 👈 Agregamos LayoutDashboard
import { useState, useEffect } from "react"

export function Navbar() {
  const { data: session } = useSession()
  const pathname = usePathname()
  const showNavbar = pathname !== "/login" && !pathname.startsWith("/admin")
  
  const [isCompact, setIsCompact] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsCompact(true)
      } else if (currentScrollY < lastScrollY) {
        setIsCompact(false)
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  // 👇 Ocultamos el Navbar en el login y en todo el panel de admin
  if (!showNavbar) return null

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <motion.div 
        layout
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={`bg-gradientss-to-r from-emerald-800/95 to-green-700/95 backdrop-blur-xl border border-emerald-500/30 shadow-[0_8px_32px_rgba(5,150,105,0.3)] flex items-center justify-between flex-nowrap overflow-hidden ${
          isCompact 
            ? "rounded-full w-auto px-4 py-3 gap-4" 
            : "rounded-full w-full max-w-6xl px-6 py-3"
        }`}
      >
        
        {/* LOGO */}
        <Link href="/" className="font-serif font-bold text-xl tracking-tight text-white flex items-center gap-2 shrink-0">
          <motion.span layout className="bg-white text-emerald-800 w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-inner shrink-0">
            N
          </motion.span>
          
          <AnimatePresence>
            {!isCompact && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden whitespace-nowrap"
              >
                Network <span className="text-emerald-200 italic font-light hidden sm:inline">Pro</span>
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
        
        {/* ENLACES CENTRALES */}
        <AnimatePresence>
          {!isCompact && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="hidden lg:flex items-center gap-6 text-sm font-medium text-emerald-50 shrink-0"
            >
              <Link href="/" className="flex items-center gap-1.5 hover:text-white transition-all"><Home className="w-4 h-4" /> Inicio</Link>
              <Link href="/productos" className="flex items-center gap-1.5 hover:text-white transition-all"><Box className="w-4 h-4" /> Productos</Link>
              <Link href="/ofertas" className="flex items-center gap-1.5 hover:text-white transition-all"><Tag className="w-4 h-4" /> Ofertas</Link>
              <Link href="/carrito" className="flex items-center gap-1.5 hover:text-white transition-all"><ShoppingCart className="w-4 h-4" /> Carrito</Link>
              <Link href={session ? "/mis-pedidos" : "/login"} className="flex items-center gap-1.5 hover:text-white transition-all"><User className="w-4 h-4" /> Mi Cuenta</Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BOTONES DERECHA */}
        <div className="flex items-center gap-4 shrink-0">
          
          <Link href="/carrito" className="text-emerald-50 hover:text-white md:hidden shrink-0">
            <ShoppingCart className="w-5 h-5" />
          </Link>

          <AnimatePresence>
            {!isCompact && (
              <motion.div 
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="flex items-center gap-4 border-l border-emerald-500/50 pl-4 overflow-hidden shrink-0"
              >
                {session ? (
                  <>
                    {/* 👇 BOTÓN DE ADMINISTRADOR 👇 */}
                    {session.user?.role === "ADMIN" && (
                      <Link 
                        href="/admin" 
                        className="flex items-center gap-2 bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 px-4 py-2 rounded-full text-xs font-bold hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        Admin
                      </Link>
                    )}

                    <span className="text-sm font-medium text-emerald-50 hidden md:block whitespace-nowrap">
                      {session.user?.name}
                    </span>
                    <button 
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="text-xs bg-emerald-950/50 hover:bg-emerald-950 text-emerald-100 px-3 py-2 rounded-full transition-colors whitespace-nowrap"
                    >
                      Salir
                    </button>
                  </>
                ) : (
                  <Link href="/login">
                    <button className="bg-white text-emerald-800 px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-emerald-900/20 whitespace-nowrap">
                      Entrar
                    </button>
                  </Link>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </motion.div>
    </nav>
  )
}