// app/admin/layout.tsx
import { Suspense } from "react"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import Link from "next/link"
import { 
  Home, LayoutDashboard, FolderKanban, CheckSquare, PieChart, 
  Users, Settings, LifeBuoy, ExternalLink, Search, ChevronDown 
} from "lucide-react"

// 1. Creamos un componente interno para la sesión
async function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)

  if (!session || session.user?.role !== "ADMIN") {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-[#0a0f14] flex font-sans text-white">
      
      {/* SIDEBAR OSCURO */}
      <aside className="w-64 bg-[#11161d] border-r border-white/10 hidden md:flex flex-col shrink-0">
        <div className="p-4">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-6 px-2">
            <span className="bg-emerald-500 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm">
              N
            </span>
            <span className="font-semibold text-lg text-white">Network Pro</span>
          </div>

          {/* Buscador */}
          <div className="relative mb-6">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-[#0a0f14] border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <div className="absolute right-2 top-2 px-1.5 py-0.5 bg-white/10 text-gray-400 text-[10px] rounded border border-white/10">⌘K</div>
          </div>

          {/* Menú */}
          <nav className="space-y-1">
            <Link href="/" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white rounded-lg text-sm font-medium transition-colors">
              <Home className="w-4 h-4" /> Home
            </Link>
            <Link href="/admin" className="flex items-center gap-3 px-3 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm font-medium">
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </Link>
            <Link href="/admin/productos" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white rounded-lg text-sm font-medium transition-colors">
              <FolderKanban className="w-4 h-4" /> Productos
            </Link>
            <Link href="/admin/pedidos" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white rounded-lg text-sm font-medium transition-colors">
              <CheckSquare className="w-4 h-4" /> Pedidos <span className="ml-auto bg-white/10 text-gray-300 py-0.5 px-2 rounded-full text-xs">8</span>
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white rounded-lg text-sm font-medium transition-colors">
              <PieChart className="w-4 h-4" /> Reporting
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white rounded-lg text-sm font-medium transition-colors">
              <Users className="w-4 h-4" /> Users
            </Link>
          </nav>

          <div className="mt-8 mb-2 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Settings</div>
          <nav className="space-y-1">
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white rounded-lg text-sm font-medium transition-colors">
              <Settings className="w-4 h-4" /> Settings
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white rounded-lg text-sm font-medium transition-colors">
              <LifeBuoy className="w-4 h-4" /> Support <span className="ml-auto flex items-center gap-1 text-xs text-emerald-400"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Online</span>
            </Link>
            <Link href="/" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white rounded-lg text-sm font-medium transition-colors">
              <ExternalLink className="w-4 h-4" /> Open in browser
            </Link>
          </nav>
        </div>

        {/* Perfil de Usuario */}
        <div className="mt-auto p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center font-bold">
              {session.user?.name?.charAt(0) || "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{session.user?.name}</p>
              <p className="text-xs text-gray-400 truncate">{session.user?.email}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 overflow-y-auto">
        {/* Header Superior */}
        <header className="bg-[#11161d] border-b border-white/10 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-400">Warpspeed</span>
            <span className="text-gray-600">/</span>
            <span className="font-medium text-white">{session.user?.name}</span>
            <span className="text-gray-600">/</span>
            <span className="font-medium text-white">Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors hidden sm:block">
             What&apos;s new?
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors hidden sm:flex items-center gap-2">
               <ExternalLink className="w-4 h-4" /> Copy link
            </button>
            <Link href="/" className="px-4 py-2 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors">
              Visit store
            </Link>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}

// 2. El layout principal envuelve todo en Suspense
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0f14] flex items-center justify-center text-emerald-500">Cargando panel...</div>}>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  )
}