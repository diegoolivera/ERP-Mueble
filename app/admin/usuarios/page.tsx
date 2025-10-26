"use client"

import { useState } from "react"
import { usuariosMock, type Usuario } from "@/lib/auth"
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

export default function UsuariosPage() {
  const [usuarios] = useState(usuariosMock)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Usuario | null>(null)
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
    rol: "vendedor" as Usuario["rol"],
    activo: true,
  })

  const handleAdd = () => {
    setEditingItem(null)
    setFormData({ nombre: "", email: "", password: "", rol: "vendedor", activo: true })
    setIsDialogOpen(true)
  }

  const handleEdit = (item: Usuario) => {
    setEditingItem(item)
    setFormData({ nombre: item.nombre, email: item.email, password: "", rol: item.rol, activo: item.activo })
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    // En una implementación real, aquí se guardaría en el backend
    alert("Funcionalidad de guardado pendiente de implementación con backend")
    setIsDialogOpen(false)
  }

  const handleDelete = (item: Usuario) => {
    if (confirm(`¿Eliminar el usuario "${item.nombre}"?`)) {
      alert("Funcionalidad de eliminación pendiente de implementación con backend")
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Usuarios</h1>
            <p className="text-muted-foreground mt-1">Gestionar usuarios del sistema</p>
          </div>
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Usuario
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Listado de Usuarios</CardTitle>
            <CardDescription>Total: {usuarios.length} usuarios</CardDescription>
          </CardHeader>
          <CardContent>
            <CrudTable
              data={usuarios}
              columns={[
                { key: "nombre", label: "Nombre" },
                { key: "email", label: "Email" },
                {
                  key: "rol",
                  label: "Rol",
                  render: (item) => (
                    <Badge variant="outline" className="capitalize">
                      {item.rol}
                    </Badge>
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
              <DialogTitle>{editingItem ? "Editar Usuario" : "Nuevo Usuario"}</DialogTitle>
              <DialogDescription>
                {editingItem ? "Modifica los datos del usuario" : "Completa los datos del nuevo usuario"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Nombre completo"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="usuario@email.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña {editingItem && "(dejar vacío para no cambiar)"}</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rol">Rol</Label>
                <Select
                  value={formData.rol}
                  onValueChange={(value: Usuario["rol"]) => setFormData({ ...formData, rol: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Administrador</SelectItem>
                    <SelectItem value="gerente">Gerente</SelectItem>
                    <SelectItem value="vendedor">Vendedor</SelectItem>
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
