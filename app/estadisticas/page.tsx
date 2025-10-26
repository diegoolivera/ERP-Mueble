"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { estadisticasGenerales, ventasMensuales } from "@/lib/mock-data"
import { DollarSign, TrendingUp, Package, TrendingDown } from "lucide-react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Line,
  LineChart,
  Area,
  AreaChart,
} from "recharts"

export default function EstadisticasPage() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(value)
  }

  const gananciasData = ventasMensuales.map((item) => ({
    mes: item.mes,
    ganancias: item.ventas - item.gastos,
  }))

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Estadísticas y Reportes</h1>
          <p className="text-muted-foreground mt-1">Análisis detallado del rendimiento del negocio</p>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ventas Totales</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(estadisticasGenerales.ventasMes)}</div>
              <p className="text-xs text-muted-foreground">Mes actual</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Gastos Totales</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(estadisticasGenerales.gastosMes)}</div>
              <p className="text-xs text-muted-foreground">Mes actual</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ganancias Netas</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(estadisticasGenerales.gananciasMes)}</div>
              <p className="text-xs text-muted-foreground">
                {((estadisticasGenerales.gananciasMes / estadisticasGenerales.ventasMes) * 100).toFixed(1)}% margen
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Inventario</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{estadisticasGenerales.stockTotal}</div>
              <p className="text-xs text-muted-foreground">{estadisticasGenerales.productosActivos} productos</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Ventas vs Gastos */}
          <Card>
            <CardHeader>
              <CardTitle>Ventas vs Gastos</CardTitle>
              <CardDescription>Comparación mensual de ingresos y egresos</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={ventasMensuales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.90 0.01 265)" />
                  <XAxis dataKey="mes" stroke="oklch(0.50 0.02 265)" />
                  <YAxis stroke="oklch(0.50 0.02 265)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(1 0 0)",
                      border: "1px solid oklch(0.90 0.01 265)",
                      borderRadius: "0.5rem",
                    }}
                    formatter={(value: number) => formatCurrency(value)}
                  />
                  <Legend />
                  <Bar dataKey="ventas" fill="oklch(0.55 0.20 220)" name="Ventas" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="gastos" fill="oklch(0.65 0.18 160)" name="Gastos" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Evolución de Ganancias */}
          <Card>
            <CardHeader>
              <CardTitle>Evolución de Ganancias</CardTitle>
              <CardDescription>Tendencia de ganancias netas mensuales</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={gananciasData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.90 0.01 265)" />
                  <XAxis dataKey="mes" stroke="oklch(0.50 0.02 265)" />
                  <YAxis stroke="oklch(0.50 0.02 265)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(1 0 0)",
                      border: "1px solid oklch(0.90 0.01 265)",
                      borderRadius: "0.5rem",
                    }}
                    formatter={(value: number) => formatCurrency(value)}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="ganancias"
                    stroke="oklch(0.55 0.20 220)"
                    strokeWidth={2}
                    name="Ganancias"
                    dot={{ fill: "oklch(0.55 0.20 220)", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Área de Ventas */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Análisis de Flujo de Caja</CardTitle>
              <CardDescription>Visualización del flujo de ingresos y egresos</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={ventasMensuales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.90 0.01 265)" />
                  <XAxis dataKey="mes" stroke="oklch(0.50 0.02 265)" />
                  <YAxis stroke="oklch(0.50 0.02 265)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(1 0 0)",
                      border: "1px solid oklch(0.90 0.01 265)",
                      borderRadius: "0.5rem",
                    }}
                    formatter={(value: number) => formatCurrency(value)}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="ventas"
                    stackId="1"
                    stroke="oklch(0.55 0.20 220)"
                    fill="oklch(0.55 0.20 220 / 0.6)"
                    name="Ventas"
                  />
                  <Area
                    type="monotone"
                    dataKey="gastos"
                    stackId="2"
                    stroke="oklch(0.65 0.18 160)"
                    fill="oklch(0.65 0.18 160 / 0.6)"
                    name="Gastos"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Resumen de Gastos por Categoría</CardTitle>
              <CardDescription>Distribución de egresos del mes actual</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {estadisticasGenerales.gastosCategoria.map((cat) => (
                  <div key={cat.categoria} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-primary" />
                      <span className="text-sm font-medium">{cat.categoria}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">{formatCurrency(cat.total)}</p>
                      <p className="text-xs text-muted-foreground">
                        {((cat.total / estadisticasGenerales.gastosMes) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Indicadores Clave</CardTitle>
              <CardDescription>Métricas importantes del negocio</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm text-muted-foreground">Margen de Ganancia</span>
                  <span className="text-lg font-bold text-primary">
                    {((estadisticasGenerales.gananciasMes / estadisticasGenerales.ventasMes) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm text-muted-foreground">Ratio Gastos/Ventas</span>
                  <span className="text-lg font-bold">
                    {((estadisticasGenerales.gastosMes / estadisticasGenerales.ventasMes) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm text-muted-foreground">Venta Promedio por Producto</span>
                  <span className="text-lg font-bold">
                    {formatCurrency(estadisticasGenerales.ventasMes / estadisticasGenerales.productosActivos)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Stock Promedio por Producto</span>
                  <span className="text-lg font-bold">
                    {(estadisticasGenerales.stockTotal / estadisticasGenerales.productosActivos).toFixed(1)} unidades
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
