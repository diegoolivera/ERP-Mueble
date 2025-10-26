"use client"

import { useState } from "react"
import { useCatalogs, type Estado } from "@/lib/catalogs-data"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function EstadosPage() {
  const { estados, addEstado, updateEstado, deleteEstado } = useCatalogs()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Estado | null>(null)
  const [formData, setFormData] = useState<Omit<Estado, "id">>({
    nombre: "",
    tipo: "general",
    color: "#3b82f6",
    activo: true,
  })

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({ nombre: "", tipo: "general", color: "#3b82f6", activo: true })
    setIsDialogOpen(true)
  }

  const handleEdit = (item: Estado) => {
    setEditingItem(item)
    setFormData({ nombre: item.nombre, tipo: item.tipo, color: item.color, activo: item.activo })
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (editingItem) {
      updateEstado(editingItem.id, formData)
    } else {
      addEstado(formData)
    }
    setIsDialogOpen(false)
  }

  const handleDelete = (item: Estado) => {
    if (confirm(`¿Eliminar el estado "${item.nombre}"?`)) {
      deleteEstado(item.id)
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Estados</h1>
            <p className="text-muted-foreground mt-1">Configurar estados de ventas y pedidos</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Estado
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Listado de Estados</CardTitle>
            <CardDescription>Total: {estados.length} estados</CardDescription>
          </CardHeader>
          <CardContent>
            <CrudTable
              data={estados}
              columns={[
                { key: "nombre", label: "Nombre" },
                {
                  key: "tipo",
                  label: "Tipo",
                  render: (item) => <Badge variant="outline">{item.tipo}</Badge>,
                },
                {
                  key: "color",
                  label: "Color",
                  render: (item) => (
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded border" style={{ backgroundColor: item.color }} />
                      <span className="text-sm text-muted-foreground">{item.color}</span>
                    </div>
                  ),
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
              <DialogTitle>{editingItem ? "Editar Estado" : "Nuevo Estado"}</DialogTitle>
              <DialogDescription>
                {editingItem ? "Modifica los datos del estado" : "Completa los datos del nuevo estado"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej: Completada, Pendiente"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tipo">Tipo</Label>
                <Select
                  value={formData.tipo}
                  onValueChange={(value: Estado["tipo"]) => setFormData({ ...formData, tipo: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="venta">Venta</SelectItem>
                    <SelectItem value="pedido">Pedido</SelectItem>
                    <SelectItem value="general">General</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="color"
                    type="color"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="w-20 h-10"
                  />
                  <Input value={formData.color} onChange={(e) => setFormData({ ...formData, color: e.target.value })} />
                </div>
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
