"use client"

import { useState } from "react"
import { useCatalogs, type TipoGasto } from "@/lib/catalogs-data"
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
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"

export default function TiposGastoPage() {
  const { tiposGasto, addTipoGasto, updateTipoGasto, deleteTipoGasto } = useCatalogs()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<TipoGasto | null>(null)
  const [formData, setFormData] = useState({ nombre: "", descripcion: "", activo: true })

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({ nombre: "", descripcion: "", activo: true })
    setIsDialogOpen(true)
  }

  const handleEdit = (item: TipoGasto) => {
    setEditingItem(item)
    setFormData({ nombre: item.nombre, descripcion: item.descripcion, activo: item.activo })
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (editingItem) {
      updateTipoGasto(editingItem.id, formData)
    } else {
      addTipoGasto(formData)
    }
    setIsDialogOpen(false)
  }

  const handleDelete = (item: TipoGasto) => {
    if (confirm(`¿Eliminar el tipo de gasto "${item.nombre}"?`)) {
      deleteTipoGasto(item.id)
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Tipos de Gasto</h1>
            <p className="text-muted-foreground mt-1">Categorías de gastos del negocio</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Tipo
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Listado de Tipos de Gasto</CardTitle>
            <CardDescription>Total: {tiposGasto.length} tipos</CardDescription>
          </CardHeader>
          <CardContent>
            <CrudTable
              data={tiposGasto}
              columns={[
                { key: "nombre", label: "Nombre" },
                { key: "descripcion", label: "Descripción" },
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
              <DialogTitle>{editingItem ? "Editar Tipo de Gasto" : "Nuevo Tipo de Gasto"}</DialogTitle>
              <DialogDescription>
                {editingItem ? "Modifica los datos del tipo de gasto" : "Completa los datos del nuevo tipo de gasto"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej: Fijo, Variable, Mercadería"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="descripcion">Descripción</Label>
                <Textarea
                  id="descripcion"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  placeholder="Descripción del tipo de gasto"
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
