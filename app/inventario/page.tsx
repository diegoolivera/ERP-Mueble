"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { muebles, type Mueble } from "@/lib/mock-data"
import { Plus, Search, Package } from "lucide-react"
import { MuebleDialog } from "@/components/mueble-dialog"
import { ResponsiveTable } from "@/components/responsive-table"
import { ExportButtons } from "@/components/export-buttons"

export default function InventarioPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoriaFilter, setCategoriaFilter] = useState<string>("todas")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedMueble, setSelectedMueble] = useState<Mueble | undefined>(undefined)
  const [mueblesList, setMueblesList] = useState<Mueble[]>(muebles)

  const categorias = ["todas", ...Array.from(new Set(muebles.map((m) => m.categoria)))]

  const filteredMuebles = mueblesList.filter((mueble) => {
    const matchesSearch =
      mueble.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mueble.proveedor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategoria = categoriaFilter === "todas" || mueble.categoria === categoriaFilter
    return matchesSearch && matchesCategoria
  })

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(value)
  }

  const handleAddMueble = () => {
    setSelectedMueble(undefined)
    setDialogOpen(true)
  }

  const handleEditMueble = (mueble: Mueble) => {
    setSelectedMueble(mueble)
    setDialogOpen(true)
  }

  const handleSaveMueble = (mueble: Mueble) => {
    if (selectedMueble) {
      setMueblesList(mueblesList.map((m) => (m.id === mueble.id ? mueble : m)))
    } else {
      setMueblesList([...mueblesList, { ...mueble, id: Date.now().toString() }])
    }
    setDialogOpen(false)
  }

  const stockTotal = filteredMuebles.reduce((sum, m) => sum + m.stock, 0)
  const valorTotal = filteredMuebles.reduce((sum, m) => sum + m.precio * m.stock, 0)

  const exportData = filteredMuebles.map((m) => ({
    nombre: m.nombre,
    categoria: m.categoria,
    proveedor: m.proveedor,
    precio: formatCurrency(m.precio),
    stock: m.stock.toString(),
    valorTotal: formatCurrency(m.precio * m.stock),
  }))

  const exportColumns = [
    { key: "nombre" as const, label: "Nombre" },
    { key: "categoria" as const, label: "Categoría" },
    { key: "proveedor" as const, label: "Proveedor" },
    { key: "precio" as const, label: "Precio" },
    { key: "stock" as const, label: "Stock" },
    { key: "valorTotal" as const, label: "Valor Total" },
  ]

  return (
    <div className="min-h-screen bg-background p-3 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-balance">Inventario de Muebles</h1>
            <p className="text-muted-foreground mt-1 text-sm md:text-base">Gestiona tu stock y mercadería</p>
          </div>
          <div className="flex gap-2">
            <ExportButtons
              data={exportData}
              columns={exportColumns}
              filename="inventario"
              title="Reporte de Inventario"
            />
            <Button onClick={handleAddMueble} className="gap-2 w-full sm:w-auto">
              <Plus className="h-4 w-4" />
              Agregar Mueble
            </Button>
          </div>
        </div>

        <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Productos</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{filteredMuebles.length}</div>
              <p className="text-xs text-muted-foreground">productos en inventario</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Stock Total</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stockTotal}</div>
              <p className="text-xs text-muted-foreground">unidades disponibles</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(valorTotal)}</div>
              <p className="text-xs text-muted-foreground">valor del inventario</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Filtros</CardTitle>
            <CardDescription className="text-sm">Busca y filtra tu inventario</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3 md:flex-row md:gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nombre o proveedor..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={categoriaFilter} onValueChange={setCategoriaFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Categoría" />
                </SelectTrigger>
                <SelectContent>
                  {categorias.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Lista de Muebles</CardTitle>
            <CardDescription className="text-sm">
              Mostrando {filteredMuebles.length} de {mueblesList.length} productos
            </CardDescription>
          </CardHeader>
          <CardContent className="p-3 md:p-6">
            <ResponsiveTable
              data={filteredMuebles}
              columns={[
                { key: "nombre", label: "Nombre", render: (m) => <span className="font-medium">{m.nombre}</span> },
                {
                  key: "categoria",
                  label: "Categoría",
                  render: (m) => <Badge variant="secondary">{m.categoria}</Badge>,
                },
                { key: "proveedor", label: "Proveedor" },
                {
                  key: "precio",
                  label: "Precio",
                  className: "text-right",
                  render: (m) => formatCurrency(m.precio),
                },
                {
                  key: "stock",
                  label: "Stock",
                  className: "text-right",
                  render: (m) => <Badge variant={m.stock < 5 ? "destructive" : "default"}>{m.stock}</Badge>,
                },
                {
                  key: "valorTotal",
                  label: "Valor Total",
                  className: "text-right",
                  render: (m) => formatCurrency(m.precio * m.stock),
                },
              ]}
              onEdit={handleEditMueble}
              getItemId={(m) => m.id}
              emptyMessage="No se encontraron muebles"
            />
          </CardContent>
        </Card>
      </div>

      <MuebleDialog open={dialogOpen} onOpenChange={setDialogOpen} mueble={selectedMueble} onSave={handleSaveMueble} />
    </div>
  )
}
