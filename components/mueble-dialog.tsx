"use client"

import type React from "react"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Mueble } from "@/lib/mock-data"

interface MuebleDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  mueble?: Mueble
  onSave: (mueble: Mueble) => void
}

export function MuebleDialog({ open, onOpenChange, mueble, onSave }: MuebleDialogProps) {
  const [formData, setFormData] = useState<Partial<Mueble>>({
    nombre: "",
    categoria: "Sala",
    precio: 0,
    stock: 0,
    proveedor: "",
    fechaIngreso: new Date().toISOString().split("T")[0],
    imagen: "/assorted-living-room-furniture.png",
  })

  
  useEffect(() => {
    if (mueble) {
      setFormData(mueble)
    } else {
      setFormData({
        nombre: "",
        categoria: "Sala",
        precio: 0,
        stock: 0,
        proveedor: "",
        fechaIngreso: new Date().toISOString().split("T")[0],
        imagen: "/assorted-living-room-furniture.png",
      })
    }
  }, [mueble, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData as Mueble)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{mueble ? "Editar Mueble" : "Agregar Nuevo Mueble"}</DialogTitle>
          <DialogDescription>
            {mueble ? "Modifica los datos del mueble" : "Completa los datos del nuevo mueble"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="nombre">Nombre</Label>
              <Input
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="categoria">Categoría</Label>
              <Select
                value={formData.categoria}
                onValueChange={(value) => setFormData({ ...formData, categoria: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sala">Sala</SelectItem>
                  <SelectItem value="Comedor">Comedor</SelectItem>
                  <SelectItem value="Dormitorio">Dormitorio</SelectItem>
                  <SelectItem value="Oficina">Oficina</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="precio">Precio</Label>
                <Input
                  id="precio"
                  type="number"
                  value={ formData.precio == 0 ? "" :formData.precio}
                  onChange={(e) => setFormData({ ...formData, precio: Number(e.target.value) })}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="stock">Stock</Label>
                <Input
                  id="stock"
                  type="number"
                   value={ formData.stock == 0 ? "" :formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                  required
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="proveedor">Proveedor</Label>
              <Input
                id="proveedor"
                value={formData.proveedor}
                onChange={(e) => setFormData({ ...formData, proveedor: e.target.value })}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="fechaIngreso">Fecha de Ingreso</Label>
              <Input
                id="fechaIngreso"
                type="date"
                value={formData.fechaIngreso}
                onChange={(e) => setFormData({ ...formData, fechaIngreso: e.target.value })}
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">{mueble ? "Guardar Cambios" : "Agregar Mueble"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
