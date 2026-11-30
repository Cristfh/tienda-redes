"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  CalendarDays,
  Check,
  CheckCircle2,
  MessageCircle,
  Share2,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { processCheckout } from "@/lib/actions/checkout"
import { formatCurrency } from "@/lib/utils"

type PaymentStep = "amount" | "confirm" | "sending" | "receipt"

const keypadKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "delete"]

export function YappySimulatorForm({ total }: { total: number }) {
  const router = useRouter()
  const [step, setStep] = useState<PaymentStep>("amount")
  const [amount, setAmount] = useState("")
  const [message, setMessage] = useState("")
  const [verified, setVerified] = useState(false)
  const [orderNumber, setOrderNumber] = useState<string | null>(null)
  const [paidAt, setPaidAt] = useState<Date | null>(null)
  const [errorMessage, setErrorMessage] = useState("")
  const [shareMessage, setShareMessage] = useState("")

  useEffect(() => {
    if (step !== "confirm") return

    const timer = window.setTimeout(() => setVerified(true), 900)
    return () => window.clearTimeout(timer)
  }, [step])

  useEffect(() => {
    if (step !== "amount") return

    const handlePhysicalKey = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      if (/^\d$/.test(event.key) || event.key === "." || event.key === ",") {
        event.preventDefault()
        const key = event.key === "," ? "." : event.key
        setAmount(current => {
          if (key === ".") {
            if (current.includes(".")) return current
            return current ? `${current}.` : "0."
          }
          const decimals = current.split(".")[1]
          if (decimals && decimals.length >= 2) return current
          if (current === "" || current === "0") return key
          return `${current}${key}`
        })
      } else if (event.key === "Backspace") {
        event.preventDefault()
        setAmount(current => current.length <= 1 ? "" : current.slice(0, -1))
      }
    }

    window.addEventListener("keydown", handlePhysicalKey)
    return () => window.removeEventListener("keydown", handlePhysicalKey)
  }, [step])

  const parsedAmount = Number(amount)
  const isExactAmount =
    amount !== "" &&
    Number.isFinite(parsedAmount) &&
    Math.round(parsedAmount * 100) === Math.round(total * 100)
  const handleKeypad = (key: string) => {
    setAmount(current => {
      if (key === "delete") {
        return current.length <= 1 ? "" : current.slice(0, -1)
      }

      if (key === ".") {
        if (current.includes(".")) return current
        return current ? `${current}.` : "0."
      }

      const decimals = current.split(".")[1]
      if (decimals && decimals.length >= 2) return current
      const currentAmount = current || "0"
      return currentAmount === "0" ? key : `${currentAmount}${key}`
    })
  }

  const handleSend = async () => {
    if (!verified || !isExactAmount) return

    setErrorMessage("")
    setStep("sending")

    try {
      await new Promise(resolve => window.setTimeout(resolve, 1600))
      const result = await processCheckout("YAPPY")

      if (!result.success || !result.orderNumber) {
        setErrorMessage(
          result.success
            ? "El pago se procesó, pero no se recibió el número de confirmación."
            : result.error || "No se pudo completar el envío."
        )
        setStep("confirm")
        setVerified(true)
        return
      }

      setOrderNumber(result.orderNumber)
      setPaidAt(new Date())
      setStep("receipt")
    } catch (error) {
      console.error(error)
      setErrorMessage("No se pudo completar el envío. Inténtalo nuevamente.")
      setStep("confirm")
      setVerified(true)
    }
  }

  const handleShare = async () => {
    if (!orderNumber) return

    const receipt = `Envío Yappy de ${formatCurrency(total)} a Network Pro. Confirmación: ${orderNumber}.`

    try {
      if (navigator.share) {
        await navigator.share({ title: "Recibo de Yappy", text: receipt })
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(receipt)
        setShareMessage("Recibo copiado al portapapeles.")
      } else {
        setShareMessage("No se pudo compartir el recibo desde este navegador.")
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return
      console.error(error)
      setShareMessage("No se pudo compartir el recibo.")
    }
  }

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-[#eaf5fc] p-2 sm:p-5">
      <div className="relative flex h-[calc(100dvh-1rem)] w-full max-w-97.5 flex-col overflow-hidden rounded-[2.7rem] border-[9px] border-[#18212b] bg-[#f4faff] shadow-[0_28px_80px_rgba(16,45,68,0.3)] sm:h-[min(820px,calc(100dvh-2.5rem))] max-sm:max-w-none max-sm:rounded-none max-sm:border-0">
        {step === "amount" && (
          <>
            <header className="relative z-10 flex h-16 shrink-0 items-center justify-center bg-linear-to-br from-[#45c9ff] to-[#1688d9] px-5 pb-2 text-white shadow-[0_4px_16px_rgba(21,130,198,0.18)]">
              <button
                type="button"
                onClick={() => window.history.length > 1 ? router.back() : router.push("/checkout")}
                aria-label="Volver al checkout"
                className="absolute bottom-3.5 left-4 flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white/15 active:scale-95"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <span className="text-base font-bold tracking-tight">Enviar</span>
            </header>

            <main className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#f4faff]">
              <div className="relative shrink-0 bg-linear-to-br from-[#45c9ff] to-[#1688d9] px-4 pb-4 pt-5">
                <div className="absolute inset-x-0 bottom-0 h-9 rounded-t-[50%] bg-[#f4faff]" />
                <section className="relative rounded-[1.35rem] bg-white px-5 pb-2 pt-7 text-center shadow-[0_12px_28px_rgba(24,87,129,0.16)]">
                  <div className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-[5px] border-white bg-[#ffc8d7] text-lg font-black text-[#1474c5] shadow-[0_5px_12px_rgba(30,75,105,0.16)]">
                    NP
                  </div>
                  <h1 className="text-[15px] font-bold text-slate-800">Network Pro</h1>
                  <p className="mt-1 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500">
                    <Smartphone className="h-3.5 w-3.5 text-[#1688d9]" />
                    +507 6000-0000
                  </p>

                  <div className="mx-auto mt-3 flex max-w-64 items-center justify-center gap-3 border-b-2 border-[#78b9e8] pb-1">
                    <span className="text-3xl font-bold text-[#1688d9]">$</span>
                    <input
                      type="text"
                      inputMode="decimal"
                      aria-label="Monto ingresado"
                      autoComplete="off"
                      value={amount}
                      placeholder="0.00"
                      onFocus={event => event.currentTarget.select()}
                      onChange={event => {
                        const nextAmount = event.target.value.replace(",", ".")
                        if (/^\d*\.?\d{0,2}$/.test(nextAmount)) setAmount(nextAmount)
                      }}
                      className="min-w-0 flex-1 bg-transparent text-right text-4xl leading-none font-bold tabular-nums text-[#1688d9] outline-none placeholder:text-[#1688d9]"
                    />
                  </div>
                  <p className="mt-2.5 text-[11px] text-slate-500">
                    Total del pedido: <span className="font-bold text-slate-600">{formatCurrency(total)}</span>
                  </p>
                  <label htmlFor="yappy-message" className="mt-2 flex h-9 items-center gap-2 rounded-full border border-slate-100 bg-[#f4f7fa] px-4 transition focus-within:border-[#78b9e8] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(33,174,240,0.12)]">
                    <input
                      id="yappy-message"
                      value={message}
                      onChange={event => setMessage(event.target.value)}
                      maxLength={100}
                      placeholder="Agregar mensaje"
                      className="min-w-0 flex-1 bg-transparent text-left text-xs text-slate-700 outline-none placeholder:text-slate-400"
                    />
                    <MessageCircle className="h-7 w-7 shrink-0 rounded-full bg-[#1688d9] p-1.5 text-white" />
                  </label>
                </section>
              </div>

              <div className="flex shrink-0 flex-col justify-end px-5 pb-3">
                <div className="grid grid-cols-3 gap-x-2 gap-y-0">
                  {keypadKeys.map(key => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleKeypad(key)}
                      aria-label={key === "delete" ? "Borrar último dígito" : key}
                      className="flex h-10 items-center justify-center rounded-2xl text-2xl font-semibold text-slate-700 transition hover:bg-white active:scale-90 active:bg-[#dff3fd]"
                    >
                      {key === "delete" ? <X className="h-5 w-5 rounded-full bg-slate-400 p-1 text-white" /> : key}
                    </button>
                  ))}
                </div>
                {!isExactAmount && (
                  <p className="mb-2.5 mt-1 text-center text-xs text-slate-500">
                    Ingresa el total exacto del pedido para continuar.
                  </p>
                )}
                <button
                  type="button"
                  disabled={!isExactAmount}
                  onClick={() => {
                    setVerified(false)
                    setStep("confirm")
                  }}
                  className="mt-1 h-11 w-full rounded-full bg-linear-to-r from-[#1688d9] to-[#43bff4] text-base font-bold text-white shadow-[0_8px_20px_rgba(22,136,217,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(22,136,217,0.28)] active:translate-y-0 disabled:cursor-not-allowed disabled:bg-none disabled:bg-[#b2d2ef] disabled:shadow-none"
                >
                  Siguiente
                </button>
                <p className="mt-2 text-center text-[10px] text-slate-400">
                  Simulación de pago · No se realizará un cargo real
                </p>
              </div>
            </main>
          </>
        )}

        {step === "confirm" && (
          <>
            <header className="flex h-14 shrink-0 items-center justify-center bg-[#168dc7] px-5 text-white">
              <button
                type="button"
                onClick={() => {
                  setErrorMessage("")
                  setStep("amount")
                }}
                aria-label="Corregir monto"
                className="absolute left-4 rounded-full p-1 transition hover:bg-white/15"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <span className="text-sm font-bold">Confirmar envío</span>
            </header>

            <main className="relative flex min-h-0 flex-1 flex-col justify-between bg-[#f4faff] px-4 py-8">
              <div className="rounded-2xl bg-white p-5 text-center shadow-md">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5c2d1] text-lg font-black text-[#1474c5]">
                  NP
                </div>
                <p className="text-sm font-bold text-slate-700">Network Pro</p>
                <p className="text-xs text-slate-500">+507 6000-0000</p>
                <p className="mt-5 text-sm text-slate-500">Vas a enviar</p>
                <p className="mt-1 text-3xl font-bold text-[#1479cc]">{formatCurrency(total)}</p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-sm text-slate-600">
                  {message || "Pago de pedido"}
                </p>
              </div>

              <div className="absolute inset-0 bg-slate-900/35" />
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirm-title"
                className="absolute left-1/2 top-1/2 z-10 w-[min(260px,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white px-5 py-5 text-center shadow-xl"
              >
                {verified ? (
                  <CheckCircle2 className="mx-auto h-7 w-7 text-[#1ca9e9]" />
                ) : (
                  <ShieldCheck className="mx-auto h-7 w-7 animate-pulse text-[#1ca9e9]" />
                )}
                <h1 id="confirm-title" className="mt-2 text-base font-bold text-slate-700">
                  {verified ? "¿Confirmas este envío?" : "Verificando..."}
                </h1>
                <p className="mt-1 text-xs text-slate-500">
                  {verified ? formatCurrency(total) : "Estamos validando los datos del pago."}
                </p>
                {errorMessage && (
                  <p role="alert" className="mt-3 text-xs font-medium text-red-600">{errorMessage}</p>
                )}
              </div>

              <div className="relative z-10 mt-auto flex gap-2 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMessage("")
                    setStep("amount")
                  }}
                  className="h-11 flex-1 rounded-full border border-[#1472bd] bg-white font-semibold text-[#1472bd] transition hover:bg-blue-50"
                >
                  Corregir
                </button>
                <button
                  type="button"
                  disabled={!verified}
                  onClick={handleSend}
                  className="h-11 flex-1 rounded-full bg-[#1472bd] font-semibold text-white transition hover:bg-[#0d64ad] disabled:cursor-wait disabled:opacity-60"
                >
                  Sí, enviar
                </button>
              </div>
            </main>
          </>
        )}

        {step === "sending" && (
          <main className="flex min-h-0 flex-1 flex-col items-center justify-center bg-[#f4faff] text-center">
            <div className="relative flex h-56 w-56 items-center justify-center">
              <div className="absolute inset-0 rounded-full border-[3px] border-[#20b6fa]" />
              <div className="absolute inset-3 animate-spin rounded-full border-[5px] border-transparent border-t-[#20b6fa] border-r-[#20b6fa]" />
              <div className="flex items-center -space-x-1">
                <span className="h-6 w-6 rounded-full bg-[#19b8ed]" />
                <span className="h-6 w-6 rounded-full bg-[#ff9a37]" />
              </div>
            </div>
            <p className="mt-12 text-base font-bold text-[#1265a9]">Enviando...</p>
            <p className="mt-2 text-sm text-slate-500">{formatCurrency(total)} a Network Pro</p>
          </main>
        )}

        {step === "receipt" && (
          <>
            <header className="flex h-14 shrink-0 items-center bg-[#21aef0] px-5 text-white">
              <div className="flex items-center gap-2 font-black tracking-tight">
                <span className="flex items-center -space-x-1">
                  <span className="h-3 w-3 rounded-full bg-white/80" />
                  <span className="h-3 w-3 rounded-full bg-white" />
                </span>
                yappy
              </div>
            </header>

            <main className="min-h-0 flex-1 overflow-y-auto bg-[#f4faff] px-4 pb-5">
              <section className="relative -mx-4 rounded-b-3xl bg-[#21aef0] px-5 pb-10 pt-5 text-white">
                <p className="text-sm font-semibold">¡Listo! Enviaste</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-3xl font-bold">{formatCurrency(total)}</span>
                  <Check className="h-5 w-5 rounded-full bg-[#13b66a] p-1 text-white" />
                </div>
              </section>

              <section className="relative -mt-5 rounded-2xl bg-white p-4 shadow-[0_5px_18px_rgba(30,75,105,0.14)]">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-[11px] text-slate-400">Enviado a</p>
                    <p className="mt-1 text-sm font-bold text-slate-700">Network Pro</p>
                    <p className="text-xs text-slate-500">+507 6000-0000</p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5c2d1] font-black text-[#1474c5]">
                    NP
                  </div>
                </div>

                <div className="space-y-3 py-3 text-xs">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-slate-400">
                      <CalendarDays className="h-4 w-4" /> Fecha
                    </span>
                    <span className="text-right font-medium text-slate-700">
                      {paidAt ? new Intl.DateTimeFormat("es-PA", { dateStyle: "medium", timeStyle: "short" }).format(paidAt) : ""}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3 border-t border-slate-100 pt-3">
                    <span className="flex items-center gap-2 text-slate-400">
                      <MessageCircle className="h-4 w-4" /> Mensaje
                    </span>
                    <span className="text-right font-medium text-slate-700">{message || "Pago de pedido"}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                    <span className="flex items-center gap-2 text-slate-400">
                      <ShieldCheck className="h-4 w-4" /> Confirmación
                    </span>
                    <span className="max-w-37.5 truncate text-right font-medium text-slate-700">{orderNumber}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleShare}
                  className="flex w-full items-center justify-center gap-2 border-t border-slate-100 pt-3 text-sm font-semibold text-[#1681dc] transition hover:text-[#0d64ad]"
                >
                  <Share2 className="h-4 w-4" /> Compartir recibo
                </button>
                {shareMessage && <p role="status" className="mt-2 text-center text-xs text-slate-500">{shareMessage}</p>}
              </section>

              <Link
                href={`/checkout/exito?order=${encodeURIComponent(orderNumber ?? "")}`}
                className="mt-5 flex h-12 w-full items-center justify-center rounded-full bg-[#1472bd] text-sm font-bold text-white transition hover:bg-[#0d64ad]"
              >
                Ver recibo de la tienda
              </Link>
              <p className="mt-3 flex items-center justify-center gap-1 text-[10px] text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5" /> Pago simulado con éxito
              </p>
            </main>
          </>
        )}
      </div>
    </div>
  )
}
