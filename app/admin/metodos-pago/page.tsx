"use client"

import { useState } from "react"
import { useCatalogs, type MetodoPago } from "@/lib/catalogs-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus } from "lucide-react"
import { CrudTable } from "@/components/crud-table"
import { Badge } from "@/components/ui/badge"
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
import { Switch } from "@/components/ui/switch"

export default function MetodosPagoPage() {
  const { metodosPago, addMetodoPago, updateMetodoPago, deleteMetodoPago } = useCatalogs()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MetodoPago | null>(null)
  const [formData, setFormData] = useState({ nombre: "", comision: 0, activo: true })

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({ nombre: "", comision: 0, activo: true })
    setIsDialogOpen(true)
  }

  const handleEdit = (item: MetodoPago) => {
    setEditingItem(item)
    setFormData({ nombre: item.nombre, comision: item.comision, activo: item.activo })
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (editingItem) {
      updateMetodoPago(editingItem.id, formData)
    } else {
      addMetodoPago(formData)
    }
    setIsDialogOpen(false)
  }

  const handleDelete = (item: MetodoPago) => {
    if (confirm(`¿Eliminar el método de pago "${item.nombre}"?`)) {
      deleteMetodoPago(item.id)
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Métodos de Pago</h1>
            <p className="text-muted-foreground mt-1">Administrar formas de pago</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Método
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Listado de Métodos de Pago</CardTitle>
            <CardDescription>Total: {metodosPago.length} métodos</CardDescription>
          </CardHeader>
          <CardContent>
            <CrudTable
              data={metodosPago}
              columns={[
                { key: "nombre", label: "Nombre" },
                {
                  key: "comision",
                  label: "Comisión",
                  render: (item) => <span>{item.comision}%</span>,
                },
                {
                  key: "activo",
                  label: "Estado",
                  render: (item) => (
                    <Badge variant={item.activo ? "default" : "secondary"}>{item.activo ? "Activo" : "Inactivo"}</Badge>
                  ),
                },
              ]}
              onEdit={handleEdit}
              onDelete={handleDelete}
              getItemId={(item) => item.id}
            />
          </CardContent>
        </Card>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingItem ? "Editar Método de Pago" : "Nuevo Método de Pago"}</DialogTitle>
              <DialogDescription>
                {editingItem ? "Modifica los datos del método de pago" : "Completa los datos del nuevo método de pago"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej: Efectivo, Tarjeta de Crédito"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="comision">Comisión (%)</Label>
                <Input
                  id="comision"
                  type="number"
                  step="0.1"
                  value={formData.comision}
                  onChange={(e) => setFormData({ ...formData, comision: Number.parseFloat(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="activo">Activo</Label>
                <Switch
                  id="activo"
                  checked={formData.activo}
                  onCheckedChange={(checked) => setFormData({ ...formData, activo: checked })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave}>Guardar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
