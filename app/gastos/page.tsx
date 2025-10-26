"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ResponsiveTable } from "@/components/responsive-table"
import { gastos, type Gasto } from "@/lib/mock-data"
import { Plus, Search, TrendingDown, Calendar } from "lucide-react"
import { GastoDialog } from "@/components/gasto-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DateRangeFilter, filterByDateRange, type DateRange } from "@/components/date-range-filter"
import { ExportButtons } from "@/components/export-buttons"

export default function GastosPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoriaFilter, setCategoriaFilter] = useState<string>("todas")
  const [dateRange, setDateRange] = useState<DateRange>({
    from: new Date(new Date().setMonth(new Date().getMonth() - 1)),
    to: new Date(),
  })
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedGasto, setSelectedGasto] = useState<Gasto | undefined>(undefined)
  const [gastosList, setGastosList] = useState<Gasto[]>(gastos)

  const categorias = ["todas", ...Array.from(new Set(gastos.map((g) => g.categoria)))]

  const filteredGastos = filterByDateRange(gastosList, dateRange).filter((gasto) => {
    const matchesSearch =
      gasto.concepto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gasto.metodoPago.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategoria = categoriaFilter === "todas" || gasto.categoria === categoriaFilter

    return matchesSearch && matchesCategoria
  })

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  }

  const handleAddGasto = () => {
    setSelectedGasto(undefined)
    setDialogOpen(true)
  }

  const handleEditGasto = (gasto: Gasto) => {
    setSelectedGasto(gasto)
    setDialogOpen(true)
  }

  const handleSaveGasto = (gasto: Gasto) => {
    if (selectedGasto) {
      setGastosList(gastosList.map((g) => (g.id === gasto.id ? gasto : g)))
    } else {
      setGastosList([...gastosList, { ...gasto, id: Date.now().toString() }])
    }
    setDialogOpen(false)
  }

  const totalGastos = filteredGastos.reduce((sum, g) => sum + g.monto, 0)
  const gastosPorCategoria = filteredGastos.reduce(
    (acc, g) => {
      acc[g.categoria] = (acc[g.categoria] || 0) + g.monto
      return acc
    },
    {} as Record<string, number>,
  )

  const categoriaMayorGasto = Object.entries(gastosPorCategoria).sort((a, b) => b[1] - a[1])[0]

  const getCategoryColor = (categoria: string) => {
    const colors: Record<string, string> = {
      Fijo: "default",
      Mercadería: "secondary",
      Marketing: "outline",
      Variable: "outline",
    }
    return colors[categoria] || "default"
  }

  const exportData = filteredGastos.map((g) => ({
    fecha: formatDate(g.fecha),
    concepto: g.concepto,
    categoria: g.categoria,
    metodoPago: g.metodoPago,
    monto: formatCurrency(g.monto),
  }))

  const exportColumns = [
    { key: "fecha" as const, label: "Fecha" },
    { key: "concepto" as const, label: "Concepto" },
    { key: "categoria" as const, label: "Categoría" },
    { key: "metodoPago" as const, label: "Método de Pago" },
    { key: "monto" as const, label: "Monto" },
  ]

  return (
    <div className="min-h-screen bg-background p-3 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-balance">Gestión de Gastos</h1>
            <p className="text-muted-foreground mt-1 text-sm md:text-base">Registra y controla tus egresos</p>
          </div>
          <div className="flex gap-2">
            <ExportButtons data={exportData} columns={exportColumns} filename="gastos" title="Reporte de Gastos" />
            <Button onClick={handleAddGasto} className="gap-2 min-w-[120px] w-auto sm:w-auto">
              <Plus className="h-4 w-4" />
              Registrar Gasto
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm md:text-base font-medium">Total Gastos</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold">{formatCurrency(totalGastos)}</div>
              <p className="text-xs md:text-sm text-muted-foreground">{filteredGastos.length} registros</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm md:text-base font-medium">Mayor Categoría</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold">{categoriaMayorGasto?.[0] || "N/A"}</div>
              <p className="text-xs md:text-sm text-muted-foreground">
                {categoriaMayorGasto ? formatCurrency(categoriaMayorGasto[1]) : "Sin datos"}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm md:text-base font-medium">Promedio por Gasto</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold">
                {filteredGastos.length > 0 ? formatCurrency(totalGastos / filteredGastos.length) : "$0"}
              </div>
              <p className="text-xs md:text-sm text-muted-foreground">valor promedio</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Filtros</CardTitle>
            <CardDescription className="text-sm">Busca y filtra tus gastos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              <DateRangeFilter value={dateRange} onChange={setDateRange} />

              {/* Search and category filters */}
              <div className="flex flex-col gap-3 md:flex-row md:gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por concepto o método de pago..."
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
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Registro de Gastos</CardTitle>
            <CardDescription className="text-sm">
              Mostrando {filteredGastos.length} de {gastosList.length} gastos
            </CardDescription>
          </CardHeader>
          <CardContent className="p-3 md:p-6">
            <ResponsiveTable
              data={filteredGastos.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())}
              columns={[
                {
                  key: "fecha",
                  label: "Fecha",
                  render: (g) => formatDate(g.fecha),
                },
                {
                  key: "concepto",
                  label: "Concepto",
                  render: (g) => <span className="font-medium">{g.concepto}</span>,
                },
                {
                  key: "categoria",
                  label: "Categoría",
                  render: (g) => <Badge variant={getCategoryColor(g.categoria) as any}>{g.categoria}</Badge>,
                },
                {
                  key: "metodoPago",
                  label: "Método de Pago",
                  mobileLabel: "Método",
                },
                {
                  key: "monto",
                  label: "Monto",
                  className: "text-right",
                  render: (g) => <span className="font-semibold">{formatCurrency(g.monto)}</span>,
                },
              ]}
              onEdit={handleEditGasto}
              getItemId={(g) => g.id}
              emptyMessage="No se encontraron gastos"
            />
          </CardContent>
        </Card>
      </div>

      <GastoDialog open={dialogOpen} onOpenChange={setDialogOpen} gasto={selectedGasto} onSave={handleSaveGasto} />
    </div>
  )
}
