"use client"

import { useState } from "react"
import { useCatalogs, type Material } from "@/lib/catalogs-data"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function MaterialesPage() {
  const { materiales, addMaterial, updateMaterial, deleteMaterial } = useCatalogs()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Material | null>(null)
  const [formData, setFormData] = useState<Omit<Material, "id">>({
    nombre: "",
    tipo: "madera",
    descripcion: "",
    activo: true,
  })

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({ nombre: "", tipo: "madera", descripcion: "", activo: true })
    setIsDialogOpen(true)
  }

  const handleEdit = (item: Material) => {
    setEditingItem(item)
    setFormData({ nombre: item.nombre, tipo: item.tipo, descripcion: item.descripcion, activo: item.activo })
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (editingItem) {
      updateMaterial(editingItem.id, formData)
    } else {
      addMaterial(formData)
    }
    setIsDialogOpen(false)
  }

  const handleDelete = (item: Material) => {
    if (confirm(`¿Eliminar el material "${item.nombre}"?`)) {
      deleteMaterial(item.id)
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Materiales</h1>
            <p className="text-muted-foreground mt-1">Tipos de materiales y acabados</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Material
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Listado de Materiales</CardTitle>
            <CardDescription>Total: {materiales.length} materiales</CardDescription>
          </CardHeader>
          <CardContent>
            <CrudTable
              data={materiales}
              columns={[
                { key: "nombre", label: "Nombre" },
                {
                  key: "tipo",
                  label: "Tipo",
                  render: (item) => <Badge variant="outline">{item.tipo}</Badge>,
                },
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
              <DialogTitle>{editingItem ? "Editar Material" : "Nuevo Material"}</DialogTitle>
              <DialogDescription>
                {editingItem ? "Modifica los datos del material" : "Completa los datos del nuevo material"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej: Roble, Acero Inoxidable"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tipo">Tipo</Label>
                <Select
                  value={formData.tipo}
                  onValueChange={(value: Material["tipo"]) => setFormData({ ...formData, tipo: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="madera">Madera</SelectItem>
                    <SelectItem value="metal">Metal</SelectItem>
                    <SelectItem value="tela">Tela</SelectItem>
                    <SelectItem value="cuero">Cuero</SelectItem>
                    <SelectItem value="plastico">Plástico</SelectItem>
                    <SelectItem value="vidrio">Vidrio</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="descripcion">Descripción</Label>
                <Textarea
                  id="descripcion"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  placeholder="Descripción del material"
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
