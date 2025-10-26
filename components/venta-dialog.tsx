"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { muebles, type Venta } from "@/lib/mock-data"

interface VentaDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (venta: Venta) => void
  venta?: Venta
}

export function VentaDialog({ open, onOpenChange, onSave, venta }: VentaDialogProps) {
  const [formData, setFormData] = useState<Partial<Venta>>({
    muebleId: "",
    muebleNombre: "",
    cantidad: 1,
    precioUnitario: 0,
    total: 0,
    cliente: "",
    fecha: new Date().toISOString().split("T")[0],
    metodoPago: "Efectivo",
    estado: "Completada",
  })

  useEffect(() => {
    if (venta) {
      setFormData(venta)
    } else {
      setFormData({
        muebleId: "",
        muebleNombre: "",
        cantidad: 1,
        precioUnitario: 0,
        total: 0,
        cliente: "",
        fecha: new Date().toISOString().split("T")[0],
        metodoPago: "Efectivo",
        estado: "Completada",
      })
    }
  }, [venta, open])

  const handleMuebleChange = (muebleId: string) => {
    const mueble = muebles.find((m) => m.id === muebleId)
    if (mueble) {
      const cantidad = formData.cantidad || 1
      setFormData({
        ...formData,
        muebleId: mueble.id,
        muebleNombre: mueble.nombre,
        precioUnitario: mueble.precio,
        total: mueble.precio * cantidad,
      })
    }
  }

  const handleCantidadChange = (cantidad: number) => {
    setFormData({
      ...formData,
      cantidad,
      total: (formData.precioUnitario || 0) * cantidad,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newVenta: Venta = {
      id: venta?.id || Date.now().toString(),
      muebleId: formData.muebleId!,
      muebleNombre: formData.muebleNombre!,
      cantidad: formData.cantidad!,
      precioUnitario: formData.precioUnitario!,
      total: formData.total!,
      cliente: formData.cliente!,
      fecha: formData.fecha!,
      metodoPago: formData.metodoPago!,
      estado: formData.estado as Venta["estado"],
    }
    onSave(newVenta)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{venta ? "Editar Venta" : "Nueva Venta"}</DialogTitle>
            <DialogDescription>
              {venta ? "Modifica los datos de la venta" : "Registra una nueva venta de muebles"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="mueble">Producto</Label>
              <Select value={formData.muebleId} onValueChange={handleMuebleChange} disabled={!!venta}>
                <SelectTrigger id="mueble">
                  <SelectValue placeholder="Selecciona un mueble" />
                </SelectTrigger>
                <SelectContent>
                  {muebles.map((mueble) => (
                    <SelectItem key={mueble.id} value={mueble.id}>
                      {mueble.nombre} - ${mueble.precio.toLocaleString()}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="cliente">Cliente</Label>
              <Input
                id="cliente"
                value={formData.cliente}
                onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                placeholder="Nombre del cliente"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="cantidad">Cantidad</Label>
                <Input
                  id="cantidad"
                  type="number"
                  min="1"
                  value={formData.cantidad == 0? "" : formData.cantidad}
                  onChange={(e) => handleCantidadChange(Number.parseInt(e.target.value) || 1)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="precioUnitario">Precio Unitario</Label>
                <Input
                  id="precioUnitario"
                  type="number"
                 
                    value={formData.precioUnitario == 0? "" : formData.precioUnitario}
                    
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      precioUnitario: Number.parseFloat(e.target.value) || 0,
                      total: (Number.parseFloat(e.target.value) || 0) * (formData.cantidad || 1),
                    })
                  }
                  required
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Total</Label>
              <div className="flex h-10 items-center rounded-md border border-input bg-muted px-3 text-lg font-semibold">
                ${formData.total?.toLocaleString()}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="fecha">Fecha</Label>
                <Input
                  id="fecha"
                  type="date"
                  value={formData.fecha}
                  onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="metodoPago">Método de Pago</Label>
                <Select
                  value={formData.metodoPago}
                  onValueChange={(value) => setFormData({ ...formData, metodoPago: value })}
                >
                  <SelectTrigger id="metodoPago">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Efectivo">Efectivo</SelectItem>
                    <SelectItem value="Transferencia">Transferencia</SelectItem>
                    <SelectItem value="Tarjeta de Crédito">Tarjeta de Crédito</SelectItem>
                    <SelectItem value="Tarjeta de Débito">Tarjeta de Débito</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="estado">Estado</Label>
              <Select
                value={formData.estado}
                onValueChange={(value) => setFormData({ ...formData, estado: value as Venta["estado"] })}
              >
                <SelectTrigger id="estado">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Completada">Completada</SelectItem>
                  <SelectItem value="Pendiente">Pendiente</SelectItem>
                  <SelectItem value="Cancelada">Cancelada</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">{venta ? "Guardar Cambios" : "Registrar Venta"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
