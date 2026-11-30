// components/Navbar.tsx
"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import { Home, Box, Tag, ShoppingCart, User, LayoutDashboard, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"

export function Navbar() {
  const { data: session } = useSession()
  const pathname = usePathname()
  const showNavbar = pathname !== "/login" && pathname !== "/registro" && !pathname.startsWith("/admin")
  
  const [isCompact, setIsCompact] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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

  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isMenuOpen])

  // 👇 Ocultamos el Navbar en el login y en todo el panel de admin
  if (!showNavbar) return null

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <motion.div 
        layout
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={`bg-linear-to-r from-emerald-800/95 to-green-700/95 backdrop-blur-xl border border-emerald-500/30 shadow-[0_8px_32px_rgba(5,150,105,0.3)] flex items-center justify-between flex-nowrap overflow-hidden ${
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
          
          <Link href="/carrito" aria-label="Carrito" className="text-emerald-50 hover:text-white lg:hidden shrink-0">
            <ShoppingCart className="w-5 h-5" />
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full text-emerald-50 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <AnimatePresence>
            {!isCompact && (
              <motion.div 
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="hidden items-center gap-4 overflow-hidden border-l border-emerald-500/50 pl-4 lg:flex"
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
                      onClick={() => signOut({ callbackUrl: "/", redirect: true })}
                      className="text-xs bg-emerald-950/50 hover:bg-emerald-950 text-emerald-100 px-3 py-2 rounded-full transition-colors whitespace-nowrap"
                    >
                      Salir
                    </button>
                  </>
                ) : (
                  <Link
                    href="/login"
                    className="bg-white text-emerald-800 px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-emerald-900/20 whitespace-nowrap"
                  >
                    Entrar
                  </Link>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </motion.div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute left-4 right-4 top-full mx-auto mt-3 max-w-6xl rounded-3xl border border-emerald-500/30 bg-emerald-950/95 p-3 text-white shadow-xl backdrop-blur-xl lg:hidden"
          >
            <div className="grid gap-1">
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-emerald-50 transition-colors hover:bg-white/10 hover:text-white">
                <Home className="h-4 w-4" /> Inicio
              </Link>
              <Link href="/productos" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-emerald-50 transition-colors hover:bg-white/10 hover:text-white">
                <Box className="h-4 w-4" /> Productos
              </Link>
              <Link href="/ofertas" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-emerald-50 transition-colors hover:bg-white/10 hover:text-white">
                <Tag className="h-4 w-4" /> Ofertas
              </Link>
              <Link href="/carrito" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-emerald-50 transition-colors hover:bg-white/10 hover:text-white">
                <ShoppingCart className="h-4 w-4" /> Carrito
              </Link>
              <Link
                href={session ? "/mis-pedidos" : "/login"}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-emerald-50 transition-colors hover:bg-white/10 hover:text-white"
              >
                <User className="h-4 w-4" /> Mi cuenta
              </Link>
              {session?.user?.role === "ADMIN" && (
                <Link href="/admin" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-emerald-50 transition-colors hover:bg-white/10 hover:text-white">
                  <LayoutDashboard className="h-4 w-4" /> Administración
                </Link>
              )}
            </div>

            {session && (
              <div className="mt-2 border-t border-white/10 pt-2">
                <p className="px-4 py-2 text-sm text-emerald-200">{session.user?.name ?? session.user?.email}</p>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/", redirect: true })}
                  className="w-full rounded-2xl px-4 py-3 text-left text-sm text-emerald-50 transition-colors hover:bg-white/10 hover:text-white"
                >
                  Cerrar sesión
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}