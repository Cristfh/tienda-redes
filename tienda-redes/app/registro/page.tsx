"use client"

import { FormEvent, useState } from "react"
import { getSession, signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setSuccess("")

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.")
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      })
      const result = await response.json() as { error?: string }

      if (!response.ok) {
        setError(result.error ?? "No se pudo crear la cuenta.")
        setIsLoading(false)
        return
      }

      const signInResult = await signIn("credentials", {
        email: email.trim().toLowerCase(),
        password,
        redirect: false
      })

      if (signInResult?.error) {
        setSuccess("Tu cuenta fue creada. Ya puedes iniciar sesión con tus datos.")
        setIsLoading(false)
        return
      }

      const session = await getSession()
      router.push(session?.user?.role === "ADMIN" ? "/admin" : "/")
      router.refresh()
    } catch {
      setError("No se pudo completar el registro. Inténtalo nuevamente.")
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#07090c] px-4 py-8 text-white sm:px-6 lg:flex lg:items-center lg:justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto flex w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0b0e12] shadow-2xl lg:min-h-[650px]"
      >
        <section className="relative hidden w-[42%] flex-col justify-between overflow-hidden bg-linear-to-br from-emerald-700 via-emerald-950 to-black p-10 md:flex">
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:32px_32px]" />
          <Link href="/" className="relative z-10 flex items-center gap-3 font-semibold tracking-wide">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-bold text-emerald-800">N</span>
            Network Pro
          </Link>
          <div className="relative z-10 py-12">
            <h1 className="font-serif text-4xl font-bold leading-tight">Empieza a comprar con tu propia cuenta.</h1>
            <p className="mt-4 text-sm leading-6 text-emerald-100/80">Crea tu cuenta en pocos pasos y consulta tus pedidos cuando quieras.</p>
            <ol className="mt-9 space-y-3">
              {["Registra tus datos", "Explora equipos de red", "Sigue tus pedidos"].map((step, index) => (
                <li key={step} className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white font-semibold text-emerald-900">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <p className="relative z-10 text-xs text-emerald-100/60">Tu información se utiliza para gestionar tu cuenta y tus compras.</p>
        </section>

        <section className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-emerald-400">Network Pro</p>
              <h2 className="font-serif text-3xl font-bold">Crear cuenta</h2>
              <p className="mt-2 text-sm text-gray-400">Ingresa tus datos para registrarte en la tienda.</p>
            </div>

            {error && (
              <p role="alert" className="mb-5 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
                {error}
              </p>
            )}
            {success && (
              <div role="status" className="mb-5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm text-emerald-200">
                <p>{success}</p>
                <Link href="/login" className="mt-2 inline-block font-semibold underline underline-offset-4">Ir a iniciar sesión</Link>
              </div>
            )}

            <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
              <div>
                <label htmlFor="register-name" className="mb-2 block text-sm font-medium text-gray-300">Nombre completo</label>
                <input
                  id="register-name"
                  name="register-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  maxLength={100}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080a0d] p-3.5 text-white outline-none transition focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="register-email" className="mb-2 block text-sm font-medium text-gray-300">Correo electrónico</label>
                <input
                  id="register-email"
                  name="register-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  maxLength={254}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080a0d] p-3.5 text-white outline-none transition focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="tu@correo.com"
                />
              </div>
              <div>
                <label htmlFor="register-password" className="mb-2 block text-sm font-medium text-gray-300">Contraseña</label>
                <input
                  id="register-password"
                  name="register-password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={72}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080a0d] p-3.5 text-white outline-none transition focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Mínimo 8 caracteres"
                />
              </div>
              <div>
                <label htmlFor="register-confirm-password" className="mb-2 block text-sm font-medium text-gray-300">Confirmar contraseña</label>
                <input
                  id="register-confirm-password"
                  name="register-confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={72}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080a0d] p-3.5 text-white outline-none transition focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Repite tu contraseña"
                />
              </div>
              <p className="text-xs text-gray-500">Usa al menos 8 caracteres para proteger tu cuenta.</p>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-xl bg-linear-to-r from-emerald-600 to-green-500 py-3.5 font-bold text-white shadow-lg shadow-emerald-950/40 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading ? "Creando cuenta..." : "Crear mi cuenta"}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-gray-400">
              ¿Ya tienes una cuenta?{" "}
              <Link href="/login" className="font-semibold text-emerald-400 transition hover:text-emerald-300">Inicia sesión</Link>
            </p>
          </div>
        </section>
      </motion.div>
    </main>
  )
}
