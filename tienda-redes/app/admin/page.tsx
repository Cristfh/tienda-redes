// app/admin/page.tsx
import { Suspense } from "react"
import { prisma } from "@/lib/prisma"
import { formatCurrency } from "@/lib/utils"
import { DollarSign, Eye, Activity, ArrowUpRight, Search, Trash2, Edit } from "lucide-react"

// 1. Movemos toda la lógica de datos a este componente interno
async function DashboardContent() {
  const totalSales = await prisma.order.aggregate({
    _sum: { total: true },
    where: { status: "PAID" }
  })
  const totalOrders = await prisma.order.count()
  const recentOrders = await prisma.order.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: { user: true }
  })

  const salesAmount = Number(totalSales._sum.total || 0)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">My dashboard</h1>
      </div>

      {/* TARJETAS DE MÉTRICAS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#11161d] p-6 rounded-xl border border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.1)] relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20"><DollarSign className="w-5 h-5 text-emerald-400" /></div>
              <p className="text-sm font-medium text-gray-400">All revenue</p>
            </div>
            <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
              <ArrowUpRight className="w-3 h-3" /> 2.4%
            </div>
          </div>
          <p className="text-3xl font-semibold text-white">{formatCurrency(salesAmount)}</p>
        </div>

        <div className="bg-[#11161d] p-6 rounded-xl border border-white/10 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/5 rounded-lg border border-white/10"><Eye className="w-5 h-5 text-gray-400" /></div>
              <p className="text-sm font-medium text-gray-400">Page views</p>
            </div>
            <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
              <ArrowUpRight className="w-3 h-3" /> 6.2%
            </div>
          </div>
          <p className="text-3xl font-semibold text-white">12,440</p>
        </div>

        <div className="bg-[#11161d] p-6 rounded-xl border border-white/10 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/5 rounded-lg border border-white/10"><Activity className="w-5 h-5 text-gray-400" /></div>
              <p className="text-sm font-medium text-gray-400">Active now</p>
            </div>
            <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
              <ArrowUpRight className="w-3 h-3" /> 0.8%
            </div>
          </div>
          <p className="text-3xl font-semibold text-white">{totalOrders}</p>
        </div>
      </div>

      {/* GRÁFICO SIMULADO */}
      <div className="bg-[#11161d] rounded-xl border border-white/10 shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
              Net revenue <span className="text-gray-600">⌄</span>
            </div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-semibold text-white">{formatCurrency(salesAmount * 0.9)}</h2>
              <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
                <ArrowUpRight className="w-3 h-3" /> 2.4%
              </span>
            </div>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
             <div className="flex bg-[#0a0f14] p-1 rounded-lg border border-white/5">
               <button className="px-3 py-1 text-sm font-medium bg-white/10 rounded-md shadow-sm text-white">12 months</button>
               <button className="px-3 py-1 text-sm font-medium text-gray-500 hover:text-gray-300">30 days</button>
               <button className="px-3 py-1 text-sm font-medium text-gray-500 hover:text-gray-300">7 days</button>
               <button className="px-3 py-1 text-sm font-medium text-gray-500 hover:text-gray-300">24 hours</button>
             </div>
             <button className="px-3 py-1.5 text-sm font-medium bg-white/5 border border-white/10 rounded-lg shadow-sm text-gray-300 flex items-center gap-2">
               Filters
             </button>
          </div>
        </div>

        <div className="relative h-64 w-full">
          <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 1000 200">
            <path 
              d="M0,150 C100,130 200,140 300,110 C400,80 500,100 600,80 C700,60 800,70 900,40 L1000,30 L1000,200 L0,200 Z" 
              fill="url(#green-gradient)" 
              opacity="0.15"
            />
            <path 
              d="M0,150 C100,130 200,140 300,110 C400,80 500,100 600,80 C700,60 800,70 900,40 L1000,30" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
            />
            <path 
              d="M0,170 C100,160 200,165 300,150 C400,120 500,130 600,120 C700,110 800,115 900,100 L1000,90" 
              fill="none" 
              stroke="#6ee7b7" 
              strokeWidth="2" 
              strokeDasharray="5,5" 
            />
            <defs>
              <linearGradient id="green-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#11161d" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        <div className="flex justify-between text-xs text-gray-500 mt-4 border-t border-white/10 pt-2">
          <span>ene</span><span>feb</span><span>mar</span><span>abr</span><span>may</span><span>jun</span>
          <span>jul</span><span>ago</span><span>sept</span><span>oct</span><span>nov</span><span>dic</span>
        </div>
      </div>

      {/* TABLA DE CLIENTES */}
      <div className="bg-[#11161d] rounded-xl border border-white/10 shadow-sm">
        <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-lg font-semibold text-white">Customers</h2>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-[#0a0f14] border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-gray-400 text-xs font-medium border-b border-white/10">
              <tr>
                <th className="p-4 w-10"><input type="checkbox" className="rounded bg-transparent border-white/20" /></th>
                <th className="p-4">Customer</th>
                <th className="p-4">Email</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Amount</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-4"><input type="checkbox" className="rounded bg-transparent border-white/20" /></td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center text-xs font-bold">
                        {order.user?.name?.charAt(0) || "U"}
                      </div>
                      <div>
                        <p className="font-medium text-white">{order.user?.name || "Invitado"}</p>
                        <p className="text-xs text-gray-500">@user</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-400">{order.user?.email || "N/A"}</td>
                  <td className="p-4 text-gray-400">{order.createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      order.status === 'PAID' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${order.status === 'PAID' ? 'bg-emerald-500' : 'bg-yellow-500'}`}></span>
                      {order.status === 'PAID' ? 'Paid' : 'Pending'}
                    </span>
                  </td>
                  <td className="p-4 font-medium text-white">{formatCurrency(Number(order.total))}</td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-1 text-gray-500 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                       <button className="p-1 text-gray-500 hover:text-emerald-400"><Edit className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// 2. La página principal solo se encarga de envolver el contenido en Suspense
export default function AdminDashboard() {
  return (
    <Suspense fallback={
      <div className="space-y-8 animate-pulse">
        <div className="h-8 bg-white/5 rounded w-1/4"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-32 bg-white/5 rounded-xl"></div>
          <div className="h-32 bg-white/5 rounded-xl"></div>
          <div className="h-32 bg-white/5 rounded-xl"></div>
        </div>
        <div className="h-64 bg-white/5 rounded-xl"></div>
        <div className="h-48 bg-white/5 rounded-xl"></div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  )
}