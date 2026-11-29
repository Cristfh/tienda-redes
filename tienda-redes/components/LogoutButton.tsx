// components/LogoutButton.tsx
"use client"

import { signOut } from "next-auth/react"

export function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="text-sm font-medium text-red-600 hover:text-red-700 hover:underline"
    >
      Cerrar Sesión
    </button>
  )
}