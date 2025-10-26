"use client"

import { useState } from "react"
import { useCatalogs, type UnidadMedida } from "@/lib/catalogs-data"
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

export default function UnidadesPage() {
  const { unidadesMedida, addUnidadMedida, updateUnidadMedida, deleteUnidadMedida } = useCatalogs()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<UnidadMedida | null>(null)
  const [formData, setFormData] = useState<Omit<UnidadMedida, "id">>({
    nombre: "",
    simbolo: "",
    tipo: "unidad",
    activo: true,
  })

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({ nombre: "", simbolo: "", tipo: "unidad", activo: true })
    setIsDialogOpen(true)
  }

  const handleEdit = (item: UnidadMedida) => {
    setEditingItem(item)
    setFormData({ nombre: item.nombre, simbolo: item.simbolo, tipo: item.tipo, activo: item.activo })
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (editingItem) {
      updateUnidadMedida(editingItem.id, formData)
    } else {
      addUnidadMedida(formData)
    }
    setIsDialogOpen(false)
  }

  const handleDelete = (item: UnidadMedida) => {
    if (confirm(`¿Eliminar la unidad "${item.nombre}"?`)) {
      deleteUnidadMedida(item.id)
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Unidades de Medida</h1>
            <p className="text-muted-foreground mt-1">Gestionar unidades (m, cm, kg, etc.)</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Nueva Unidad
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Listado de Unidades de Medida</CardTitle>
            <CardDescription>Total: {unidadesMedida.length} unidades</CardDescription>
          </CardHeader>
          <CardContent>
            <CrudTable
              data={unidadesMedida}
              columns={[
                { key: "nombre", label: "Nombre" },
                { key: "simbolo", label: "Símbolo" },
                {
                  key: "tipo",
                  label: "Tipo",
                  render: (item) => <Badge variant="outline">{item.tipo}</Badge>,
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
              <DialogTitle>{editingItem ? "Editar Unidad de Medida" : "Nueva Unidad de Medida"}</DialogTitle>
              <DialogDescription>
                {editingItem ? "Modifica los datos de la unidad" : "Completa los datos de la nueva unidad"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej: Metro, Kilogramo"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="simbolo">Símbolo</Label>
                <Input
                  id="simbolo"
                  value={formData.simbolo}
                  onChange={(e) => setFormData({ ...formData, simbolo: e.target.value })}
                  placeholder="Ej: m, kg, cm"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tipo">Tipo</Label>
                <Select
                  value={formData.tipo}
                  onValueChange={(value: UnidadMedida["tipo"]) => setFormData({ ...formData, tipo: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="longitud">Longitud</SelectItem>
                    <SelectItem value="peso">Peso</SelectItem>
                    <SelectItem value="volumen">Volumen</SelectItem>
                    <SelectItem value="unidad">Unidad</SelectItem>
                  </SelectContent>
                </Select>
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
