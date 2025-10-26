"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useSystemConfig } from "@/lib/system-config"
import { Save, RotateCcw, Palette } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ConfiguracionPage() {
  const { config, updateConfig, resetConfig } = useSystemConfig()
  const { toast } = useToast()
  const [formData, setFormData] = useState(config)

  const handleSave = () => {
    updateConfig(formData)
    toast({
      title: "Configuración guardada",
      description: "Los cambios se han aplicado correctamente",
    })
  }

  const handleReset = () => {
    resetConfig()
    setFormData({
      nombre: "Mueblería",
      colorPrimario: "#0ea5e9",
      colorSecundario: "#8b5cf6",
      colorAcento: "#f59e0b",
    })
    toast({
      title: "Configuración restablecida",
      description: "Se han restaurado los valores por defecto",
    })
  }

  const presetColors = [
    { name: "Azul", primary: "#0ea5e9", secondary: "#8b5cf6", accent: "#f59e0b" },
    { name: "Verde", primary: "#10b981", secondary: "#059669", accent: "#f59e0b" },
    { name: "Rojo", primary: "#ef4444", secondary: "#dc2626", accent: "#f59e0b" },
    { name: "Púrpura", primary: "#8b5cf6", secondary: "#7c3aed", accent: "#f59e0b" },
    { name: "Naranja", primary: "#f97316", secondary: "#ea580c", accent: "#0ea5e9" },
  ]

  const applyPreset = (preset: (typeof presetColors)[0]) => {
    setFormData({
      ...formData,
      colorPrimario: preset.primary,
      colorSecundario: preset.secondary,
      colorAcento: preset.accent,
    })
  }

  return (
    <div className="min-h-screen bg-background p-3 md:p-6">
      <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Configuración del Sistema</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            Personaliza el nombre y los colores de tu sistema
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Información General</CardTitle>
            <CardDescription>Configura el nombre de tu negocio</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre del Sistema</Label>
              <Input
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                placeholder="Ej: Mueblería El Roble"
              />
              <p className="text-xs text-muted-foreground">
                Este nombre aparecerá en el sidebar y en toda la aplicación
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Colores del Sistema
            </CardTitle>
            <CardDescription>Personaliza la paleta de colores de tu aplicación</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="colorPrimario">Color Primario</Label>
                <div className="flex gap-2">
                  <Input
                    id="colorPrimario"
                    type="color"
                    value={formData.colorPrimario}
                    onChange={(e) => setFormData({ ...formData, colorPrimario: e.target.value })}
                    className="h-10 w-20 cursor-pointer"
                  />
                  <Input
                    value={formData.colorPrimario}
                    onChange={(e) => setFormData({ ...formData, colorPrimario: e.target.value })}
                    placeholder="#0ea5e9"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="colorSecundario">Color Secundario</Label>
                <div className="flex gap-2">
                  <Input
                    id="colorSecundario"
                    type="color"
                    value={formData.colorSecundario}
                    onChange={(e) => setFormData({ ...formData, colorSecundario: e.target.value })}
                    className="h-10 w-20 cursor-pointer"
                  />
                  <Input
                    value={formData.colorSecundario}
                    onChange={(e) => setFormData({ ...formData, colorSecundario: e.target.value })}
                    placeholder="#8b5cf6"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="colorAcento">Color de Acento</Label>
                <div className="flex gap-2">
                  <Input
                    id="colorAcento"
                    type="color"
                    value={formData.colorAcento}
                    onChange={(e) => setFormData({ ...formData, colorAcento: e.target.value })}
                    className="h-10 w-20 cursor-pointer"
                  />
                  <Input
                    value={formData.colorAcento}
                    onChange={(e) => setFormData({ ...formData, colorAcento: e.target.value })}
                    placeholder="#f59e0b"
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Paletas Predefinidas</Label>
              <div className="grid gap-2 sm:grid-cols-5">
                {presetColors.map((preset) => (
                  <Button
                    key={preset.name}
                    variant="outline"
                    onClick={() => applyPreset(preset)}
                    className="h-auto flex-col gap-2 p-3"
                  >
                    <div className="flex gap-1">
                      <div className="h-6 w-6 rounded" style={{ backgroundColor: preset.primary }} />
                      <div className="h-6 w-6 rounded" style={{ backgroundColor: preset.secondary }} />
                      <div className="h-6 w-6 rounded" style={{ backgroundColor: preset.accent }} />
                    </div>
                    <span className="text-xs">{preset.name}</span>
                  </Button>
                ))}
              </div>
            </div>

            <div className="rounded-lg border p-4 space-y-3">
              <p className="text-sm font-medium">Vista Previa</p>
              <div className="flex flex-wrap gap-2">
                <Button style={{ backgroundColor: formData.colorPrimario }}>Botón Primario</Button>
                <Button
                  variant="outline"
                  style={{ borderColor: formData.colorSecundario, color: formData.colorSecundario }}
                >
                  Botón Secundario
                </Button>
                <div
                  className="px-3 py-1.5 rounded-md text-sm font-medium text-white"
                  style={{ backgroundColor: formData.colorAcento }}
                >
                  Badge de Acento
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={handleSave} className="gap-2 flex-1 sm:flex-initial">
            <Save className="h-4 w-4" />
            Guardar Cambios
          </Button>
          <Button onClick={handleReset} variant="outline" className="gap-2 bg-transparent">
            <RotateCcw className="h-4 w-4" />
            Restablecer
          </Button>
        </div>
      </div>
    </div>
  )
}
