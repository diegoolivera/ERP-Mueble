"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Search, DollarSign, TrendingUp, ShoppingCart, Calendar } from "lucide-react"
import { ventas, type Venta } from "@/lib/mock-data"
import { VentaDialog } from "@/components/venta-dialog"
import { ResponsiveTable } from "@/components/responsive-table"
import { DateRangeFilter, filterByDateRange, type DateRange } from "@/components/date-range-filter"
import { ExportButtons } from "@/components/export-buttons"

export default function VentasPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [estadoFilter, setEstadoFilter] = useState<string>("todos")
  const [dateRange, setDateRange] = useState<DateRange>({
    from: new Date(new Date().setMonth(new Date().getMonth() - 1)),
    to: new Date(),
  })
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [ventasList, setVentasList] = useState<Venta[]>(ventas)
  const [editingVenta, setEditingVenta] = useState<Venta | undefined>()

  const filteredVentas = filterByDateRange(ventasList, dateRange).filter((venta) => {
    const matchesSearch =
      venta.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      venta.muebleNombre.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesEstado = estadoFilter === "todos" || venta.estado === estadoFilter
    return matchesSearch && matchesEstado
  })

  const totalVentas = filteredVentas.reduce((sum, venta) => sum + venta.total, 0)
  const ventasCompletadas = filteredVentas.filter((v) => v.estado === "Completada").length
  const ventasMesActual = filteredVentas.filter((v) => {
    const fecha = new Date(v.fecha)
    const hoy = new Date()
    return fecha.getMonth() === hoy.getMonth() && fecha.getFullYear() === hoy.getFullYear()
  })
  const totalMesActual = ventasMesActual.reduce((sum, venta) => sum + venta.total, 0)

  const handleSaveVenta = (venta: Venta) => {
    if (editingVenta) {
      setVentasList(ventasList.map((v) => (v.id === venta.id ? venta : v)))
    } else {
      setVentasList([...ventasList, venta])
    }
    setIsDialogOpen(false)
    setEditingVenta(undefined)
  }

  const handleEditVenta = (venta: Venta) => {
    setEditingVenta(venta)
    setIsDialogOpen(true)
  }

  const getEstadoBadge = (estado: Venta["estado"]) => {
    const variants = {
      Completada: "default",
      Pendiente: "secondary",
      Cancelada: "destructive",
    } as const

    return <Badge variant={variants[estado]}>{estado}</Badge>
  }

  const exportData = filteredVentas.map((v) => ({
    fecha: new Date(v.fecha).toLocaleDateString("es-AR"),
    cliente: v.cliente,
    producto: v.muebleNombre,
    cantidad: v.cantidad.toString(),
    precioUnitario: `$${v.precioUnitario.toLocaleString()}`,
    total: `$${v.total.toLocaleString()}`,
    metodoPago: v.metodoPago,
    estado: v.estado,
  }))

  const exportColumns = [
    { key: "fecha" as const, label: "Fecha" },
    { key: "cliente" as const, label: "Cliente" },
    { key: "producto" as const, label: "Producto" },
    { key: "cantidad" as const, label: "Cantidad" },
    { key: "precioUnitario" as const, label: "Precio Unit." },
    { key: "total" as const, label: "Total" },
    { key: "metodoPago" as const, label: "Método Pago" },
    { key: "estado" as const, label: "Estado" },
  ]

  return (
    <div className="flex flex-col gap-4 md:gap-6 p-3 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Ventas</h1>
          <p className="text-muted-foreground text-sm md:text-base">Gestiona las ventas de tu mueblería</p>
        </div>
        <div className="flex gap-2">
          <ExportButtons data={exportData} columns={exportColumns} filename="ventas" title="Reporte de Ventas" />
          <Button onClick={() => setIsDialogOpen(true)} className="gap-2 min-w-[120px] w-auto sm:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            Nueva Venta
          </Button>
        </div>
      </div>

      <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Ventas</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalVentas.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">En el período seleccionado</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ventas del Mes</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalMesActual.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{ventasMesActual.length} ventas en octubre</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ventas Completadas</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{ventasCompletadas}</div>
            <p className="text-xs text-muted-foreground">De {filteredVentas.length} ventas totales</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Promedio</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${filteredVentas.length > 0 ? Math.round(totalVentas / filteredVentas.length).toLocaleString() : "0"}
            </div>
            <p className="text-xs text-muted-foreground">Por venta realizada</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 md:gap-4">
            <CardTitle className="text-lg md:text-xl">Listado de Ventas</CardTitle>
            <DateRangeFilter value={dateRange} onChange={setDateRange} />
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por cliente o producto..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={estadoFilter} onValueChange={setEstadoFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos los estados</SelectItem>
                  <SelectItem value="Completada">Completada</SelectItem>
                  <SelectItem value="Pendiente">Pendiente</SelectItem>
                  <SelectItem value="Cancelada">Cancelada</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-3 md:p-6">
          <ResponsiveTable
            data={filteredVentas}
            columns={[
              {
                key: "fecha",
                label: "Fecha",
                render: (v) =>
                  new Date(v.fecha).toLocaleDateString("es-AR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  }),
              },
              {
                key: "cliente",
                label: "Cliente",
                render: (v) => <span className="font-medium">{v.cliente}</span>,
              },
              { key: "muebleNombre", label: "Producto" },
              {
                key: "cantidad",
                label: "Cantidad",
                className: "text-center",
                render: (v) => v.cantidad,
              },
              {
                key: "precioUnitario",
                label: "Precio Unit.",
                mobileLabel: "Precio",
                className: "text-right",
                render: (v) => `$${v.precioUnitario.toLocaleString()}`,
              },
              {
                key: "total",
                label: "Total",
                className: "text-right",
                render: (v) => <span className="font-semibold">${v.total.toLocaleString()}</span>,
              },
              {
                key: "metodoPago",
                label: "Método Pago",
                mobileLabel: "Método",
              },
              {
                key: "estado",
                label: "Estado",
                render: (v) => getEstadoBadge(v.estado),
              },
            ]}
            onEdit={handleEditVenta}
            getItemId={(v) => v.id}
            emptyMessage="No se encontraron ventas"
          />
        </CardContent>
      </Card>

      <VentaDialog
        open={isDialogOpen}
        onOpenChange={(open) => {
          setIsDialogOpen(open)
          if (!open) setEditingVenta(undefined)
        }}
        onSave={handleSaveVenta}
        venta={editingVenta}
      />
    </div>
  )
}
