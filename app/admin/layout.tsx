"use client"

import type React from "react"
import { useAuth } from "@/lib/auth"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { usuario, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated && usuario?.rol !== "admin") {
      router.push("/")
    }
  }, [usuario, isAuthenticated, router])

  if (!isAuthenticated || usuario?.rol !== "admin") {
    return (
      <div className="min-h-screen bg-background p-6 flex items-center justify-center">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>No tienes permisos para acceder a esta sección. Solo administradores.</AlertDescription>
        </Alert>
      </div>
    )
  }

  return <>{children}</>
}
