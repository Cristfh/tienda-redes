"use client"

import { useEffect, useState } from "react"
import QRCode from "qrcode"
import { QrCode, X } from "lucide-react"

export function HomepageQrButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [qrCode, setQrCode] = useState<string | null>(null)
  const [siteUrl, setSiteUrl] = useState("")
  const [error, setError] = useState<string | null>(null)

  async function showQrCode() {
    const url = window.location.origin
    setIsOpen(true)
    setSiteUrl(url)
    setQrCode(null)
    setError(null)

    try {
      const dataUrl = await QRCode.toDataURL(url, {
        errorCorrectionLevel: "H",
        margin: 2,
        width: 256,
      })
      setQrCode(dataUrl)
    } catch {
      setError("No se pudo generar el código QR. Inténtalo de nuevo.")
    }
  }

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  return (
    <>
      <button
        type="button"
        onClick={showQrCode}
        className="flex items-center gap-2 rounded-full border border-white/40 px-6 py-4 font-medium text-white transition-colors hover:border-emerald-300 hover:text-emerald-300"
      >
        <QrCode className="h-5 w-5" />
        Compartir sitio
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false)
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="homepage-qr-title"
            className="relative w-full max-w-sm rounded-3xl bg-white p-7 text-center text-gray-900 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar código QR"
              className="absolute right-4 top-4 rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              <X className="h-5 w-5" />
            </button>

            <QrCode className="mx-auto mb-3 h-8 w-8 text-emerald-700" />
            <h2 id="homepage-qr-title" className="text-xl font-bold">
              Comparte nuestro sitio
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Escanea este código con la cámara de tu dispositivo.
            </p>

            <div className="mx-auto mt-5 flex min-h-64 w-64 items-center justify-center">
              {qrCode ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={qrCode} alt={`Código QR para visitar ${siteUrl}`} className="h-64 w-64" />
              ) : error ? (
                <p role="alert" className="text-sm text-red-700">{error}</p>
              ) : (
                <p role="status" className="text-sm text-gray-500">Generando código QR...</p>
              )}
            </div>

            <p className="mt-4 break-all text-xs text-gray-500">{siteUrl}</p>
          </section>
        </div>
      )}
    </>
  )
}
