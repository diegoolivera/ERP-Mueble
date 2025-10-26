"use client"

import type React from "react"

import { useSystemConfig } from "@/lib/system-config"
import { useEffect } from "react"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { config } = useSystemConfig()

  useEffect(() => {
    const root = document.documentElement

    // Convert hex to oklch (simplified - using the hex directly for now)
    root.style.setProperty("--primary", config.colorPrimario)
    root.style.setProperty("--sidebar-primary", config.colorPrimario)
    root.style.setProperty("--accent", config.colorAcento)
    root.style.setProperty("--chart-1", config.colorPrimario)
    root.style.setProperty("--chart-2", config.colorSecundario)
    root.style.setProperty("--chart-3", config.colorAcento)
  }, [config])

  return <>{children}</>
}
