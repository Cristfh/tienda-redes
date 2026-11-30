// prisma/seed.ts
import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const adminPassword = process.env.ADMIN_PASSWORD
  const adminName = process.env.ADMIN_NAME?.trim() || "Administrador"
  if (!adminEmail || !adminPassword?.trim()) {
    throw new Error("ADMIN_EMAIL y ADMIN_PASSWORD son obligatorios para ejecutar el seed")
  }

  console.log("🌱 Iniciando seed con 10 productos...")

  // 1. Categorías
  const switches = await prisma.category.upsert({ where: { slug: "switches" }, update: {}, create: { name: "Switches", slug: "switches", description: "Switches de red" } })
  const routers = await prisma.category.upsert({ where: { slug: "routers" }, update: {}, create: { name: "Routers", slug: "routers", description: "Routers inalámbricos y cableados" } })
  const aps = await prisma.category.upsert({ where: { slug: "access-points" }, update: {}, create: { name: "Access Points", slug: "access-points", description: "Puntos de acceso WiFi" } })
  const cables = await prisma.category.upsert({ where: { slug: "cables" }, update: {}, create: { name: "Cables", slug: "cables", description: "Cables de red y fibra" } })
  const tools = await prisma.category.upsert({ where: { slug: "herramientas" }, update: {}, create: { name: "Herramientas", slug: "herramientas", description: "Herramientas de instalación" } })

  // 2. Marcas
  const tplink = await prisma.brand.upsert({ where: { slug: "tp-link" }, update: {}, create: { name: "TP-Link", slug: "tp-link" } })
  const ubiquiti = await prisma.brand.upsert({ where: { slug: "ubiquiti" }, update: {}, create: { name: "Ubiquiti", slug: "ubiquiti" } })
  const cisco = await prisma.brand.upsert({ where: { slug: "cisco" }, update: {}, create: { name: "Cisco", slug: "cisco" } })
  const netgear = await prisma.brand.upsert({ where: { slug: "netgear" }, update: {}, create: { name: "Netgear", slug: "netgear" } })
  const mikrotik = await prisma.brand.upsert({ where: { slug: "mikrotik" }, update: {}, create: { name: "MikroTik", slug: "mikrotik" } })

  // 3. Productos
  const products = [
    {
      name: "Switch TP-Link 24 puertos Gigabit",
      slug: "switch-tplink-24-puertos",
      description: "Switch gestionable de 24 puertos ideal para redes empresariales.",
      categoryId: switches.id,
      brandId: tplink.id,
      basePrice: 189.99,
      images: ["https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop"],
      variants: [{ sku: "TP-SW-24", name: "24 puertos", price: 189.99, stock: 12 }]
    },
    {
      name: "Router TP-Link Archer AX21",
      slug: "router-tplink-archer",
      description: "Router WiFi 6 de doble banda de alto rendimiento.",
      categoryId: routers.id,
      brandId: tplink.id,
      basePrice: 89.99,
      images: ["https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop"],
      variants: [{ sku: "TP-RT-AX21", name: "Standard", price: 89.99, stock: 20 }]
    },
    {
      name: "Switch Cisco Catalyst 48 puertos",
      slug: "switch-cisco-catalyst-48",
      description: "Switch empresarial de nivel corporativo con gestión avanzada.",
      categoryId: switches.id,
      brandId: cisco.id,
      basePrice: 549.00,
      images: ["https://images.unsplash.com/photo-1597733336794-12d05021d510?q=80&w=800&auto=format&fit=crop"],
      variants: [{ sku: "CISCO-48", name: "48 puertos", price: 549.00, stock: 5 }]
    },
    {
      name: "Ubiquiti UniFi Dream Machine",
      slug: "ubiquiti-unifi-dream-machine",
      description: "Router, firewall, switch y controlador UniFi todo en uno.",
      categoryId: routers.id,
      brandId: ubiquiti.id,
      basePrice: 379.00,
      images: ["https://images.unsplash.com/photo-1606765962248-5e2fc0e6c6b5?q=80&w=800&auto=format&fit=crop"],
      variants: [{ sku: "UBI-UDM", name: "Standard", price: 379.00, stock: 8 }]
    },
    {
      name: "Access Point Ubiquiti UniFi 6 Pro",
      slug: "ap-ubiquiti-unifi-6-pro",
      description: "Punto de acceso WiFi 6 de techo para interiores de alta densidad.",
      categoryId: aps.id,
      brandId: ubiquiti.id,
      basePrice: 159.00,
      images: ["https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop"],
      variants: [{ sku: "UBI-AP6", name: "WiFi 6 Pro", price: 159.00, stock: 15 }]
    },
    {
      name: "Cable UTP Cat6 305m (Bobina)",
      slug: "cable-utp-cat6-305m",
      description: "Bobina de cable de red categoría 6 para instalaciones Gigabit.",
      categoryId: cables.id,
      brandId: netgear.id,
      basePrice: 89.99,
      images: ["https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop"],
      variants: [{ sku: "CAB-CAT6", name: "305 metros", price: 89.99, stock: 30 }]
    },
    {
      name: "Kit de Crimpado Profesional RJ45",
      slug: "kit-crimpado-rj45",
      description: "Incluye crimpadora, tester de red, pelacables y 50 conectores.",
      categoryId: tools.id,
      brandId: tplink.id,
      basePrice: 45.50,
      images: ["https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800&auto=format&fit=crop"],
      variants: [{ sku: "KIT-RJ45", name: "Kit completo", price: 45.50, stock: 25 }]
    },
    {
      name: "Router MikroTik hAP ac³",
      slug: "router-mikrotik-hap-ac3",
      description: "Router inalámbrico con RouterOS y 5 puertos Gigabit.",
      categoryId: routers.id,
      brandId: mikrotik.id,
      basePrice: 129.99,
      images: ["https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?q=80&w=800&auto=format&fit=crop"],
      variants: [{ sku: "MT-HAP-AC3", name: "Standard", price: 129.99, stock: 10 }]
    },
    {
      name: "Switch Netgear 8 puertos Gigabit",
      slug: "switch-netgear-8-puertos",
      description: "Switch no gestionable compacto ideal para pequeñas oficinas.",
      categoryId: switches.id,
      brandId: netgear.id,
      basePrice: 34.99,
      images: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop"],
      variants: [{ sku: "NET-8P", name: "8 puertos", price: 34.99, stock: 40 }]
    },
    {
      name: "Tester de Red RJ45 / RJ11",
      slug: "tester-de-red-rj45",
      description: "Herramienta de diagnóstico para verificar continuidad en cables de red.",
      categoryId: tools.id,
      brandId: tplink.id,
      basePrice: 15.99,
      images: ["https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop"],
      variants: [{ sku: "TEST-RJ45", name: "Standard", price: 15.99, stock: 50 }]
    }
  ]

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        categoryId: p.categoryId,
        brandId: p.brandId,
        basePrice: p.basePrice,
        images: p.images,
        specs: {},
        variants: { create: p.variants }
      }
    })
  }

  // 4. Usuarios
  const adminHash = await bcrypt.hash(adminPassword, 10)
  await prisma.user.updateMany({
    where: { role: "ADMIN", email: { not: adminEmail } },
    data: { role: "CUSTOMER" }
  })
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: adminName, passwordHash: adminHash, role: "ADMIN" },
    create: { email: adminEmail, name: adminName, passwordHash: adminHash, role: "ADMIN" }
  })

  console.log("✅ Seed completado. 10 productos insertados.")
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })