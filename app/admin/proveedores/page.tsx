"use client"

import { useState } from "react"
import { useCatalogs, type Proveedor } from "@/lib/catalogs-data"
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

export default function ProveedoresPage() {
  const { proveedores, addProveedor, updateProveedor, deleteProveedor } = useCatalogs()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Proveedor | null>(null)
  const [formData, setFormData] = useState({
    nombre: "",
    contacto: "",
    telefono: "",
    email: "",
    direccion: "",
    activo: true,
  })

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({ nombre: "", contacto: "", telefono: "", email: "", direccion: "", activo: true })
    setIsDialogOpen(true)
  }

  const handleEdit = (item: Proveedor) => {
    setEditingItem(item)
    setFormData({
      nombre: item.nombre,
      contacto: item.contacto,
      telefono: item.telefono,
      email: item.email,
      direccion: item.direccion,
      activo: item.activo,
    })
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (editingItem) {
      updateProveedor(editingItem.id, formData)
    } else {
      addProveedor(formData)
    }
    setIsDialogOpen(false)
  }

  const handleDelete = (item: Proveedor) => {
    if (confirm(`¿Eliminar el proveedor "${item.nombre}"?`)) {
      deleteProveedor(item.id)
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Proveedores</h1>
            <p className="text-muted-foreground mt-1">Administrar proveedores de mercadería</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Proveedor
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Listado de Proveedores</CardTitle>
            <CardDescription>Total: {proveedores.length} proveedores</CardDescription>
          </CardHeader>
          <CardContent>
            <CrudTable
              data={proveedores}
              columns={[
                { key: "nombre", label: "Nombre" },
                { key: "contacto", label: "Contacto" },
                { key: "telefono", label: "Teléfono" },
                { key: "email", label: "Email" },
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
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingItem ? "Editar Proveedor" : "Nuevo Proveedor"}</DialogTitle>
              <DialogDescription>
                {editingItem ? "Modifica los datos del proveedor" : "Completa los datos del nuevo proveedor"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre</Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    placeholder="Nombre del proveedor"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contacto">Contacto</Label>
                  <Input
                    id="contacto"
                    value={formData.contacto}
                    onChange={(e) => setFormData({ ...formData, contacto: e.target.value })}
                    placeholder="Persona de contacto"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="telefono">Teléfono</Label>
                  <Input
                    id="telefono"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    placeholder="+54 11 1234-5678"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="contacto@proveedor.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="direccion">Dirección</Label>
                <Textarea
                  id="direccion"
                  value={formData.direccion}
                  onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                  placeholder="Dirección completa"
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
