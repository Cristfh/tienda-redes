// components/AdminSidebar.tsx
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import Link from "next/link"
import { LayoutDashboard, Package, ShoppingBag, ArrowLeft } from "lucide-react"
import { LogoutButton } from "@/components/LogoutButton"

export async function AdminSidebar() {
  const session = await getServerSession(authOptions)

  // 🔐 Protección: Si no es admin, lo mandamos al login
  if (!session || session.user?.role !== "ADMIN") {
    redirect("/login")
  }

  return (
    // 👇 Agregamos pt-28 para que no lo tape el Navbar
    <aside className="w-full md:w-64 bg-[#11161d] border-r border-white/10 p-6 pt-28 flex flex-col justify-between shrink-0">
      <div>
        <Link href="/admin" className="flex items-center gap-2 mb-10">
          <span className="bg-emerald-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-serif font-bold text-sm shadow-lg">
            N
          </span>
          <span className="font-serif font-bold text-xl text-white">Admin Panel</span>
        </Link>

        <nav className="space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/10 text-emerald-400 font-medium transition-colors">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </Link>
          <Link href="/admin/productos" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
            <Package className="w-5 h-5" /> Productos
          </Link>
          <Link href="/admin/pedidos" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
            <ShoppingBag className="w-5 h-5" /> Pedidos
          </Link>
        </nav>
      </div>

      <div className="pt-6 border-t border-white/10 space-y-2">
        <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> Volver a la tienda
        </Link>
        <div className="px-4 py-2 flex items-center justify-between text-gray-400 text-sm">
           <span>{session.user?.name}</span>
           <LogoutButton />
        </div>
      </div>

    </aside>
  )
}