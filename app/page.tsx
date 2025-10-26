"use client"

import { StatsCard } from "@/components/stats-card"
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
  Pie,
  PieChart,
  Cell,
} from "recharts"
import Link from "next/link"

const COLORS = ["oklch(0.55 0.20 220)", "oklch(0.65 0.18 160)", "oklch(0.70 0.15 85)", "oklch(0.60 0.20 310)"]

export default function DashboardPage() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="min-h-screen bg-background p-3 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-balance">
              Sistema de Gestión - Mueblería
            </h1>
            <p className="text-muted-foreground mt-1 text-sm md:text-base">Panel de control y estadísticas</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-sm text-muted-foreground">Octubre 2025</p>
            <p className="text-base md:text-lg font-semibold">Mes Actual</p>
          </div>
        </div>

        <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Ventas del Mes"
            value={formatCurrency(estadisticasGenerales.ventasMes)}
            icon={DollarSign}
            trend={{ value: "12% vs mes anterior", isPositive: true }}
          />
          <StatsCard
            title="Gastos del Mes"
            value={formatCurrency(estadisticasGenerales.gastosMes)}
            icon={TrendingDown}
            description="Total de egresos"
          />
          <StatsCard
            title="Ganancias Netas"
            value={formatCurrency(estadisticasGenerales.gananciasMes)}
            icon={TrendingUp}
            trend={{ value: "18% vs mes anterior", isPositive: true }}
          />
          <StatsCard
            title="Stock Total"
            value={`${estadisticasGenerales.stockTotal} unidades`}
            icon={Package}
            description={`${estadisticasGenerales.productosActivos} productos activos`}
          />
        </div>

        <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Ventas vs Gastos</CardTitle>
              <CardDescription className="text-sm">Últimos 7 meses</CardDescription>
            </CardHeader>
            <CardContent className="p-3 md:p-6">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={ventasMensuales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.90 0.01 265)" />
                  <XAxis dataKey="mes" stroke="oklch(0.50 0.02 265)" fontSize={12} />
                  <YAxis stroke="oklch(0.50 0.02 265)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(1 0 0)",
                      border: "1px solid oklch(0.90 0.01 265)",
                      borderRadius: "0.5rem",
                    }}
                    formatter={(value: number) => formatCurrency(value)}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar dataKey="ventas" fill="oklch(0.55 0.20 220)" name="Ventas" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="gastos" fill="oklch(0.65 0.18 160)" name="Gastos" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Gastos por Categoría</CardTitle>
              <CardDescription className="text-sm">Distribución del mes actual</CardDescription>
            </CardHeader>
            <CardContent className="p-3 md:p-6">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={estadisticasGenerales.gastosCategoria}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ categoria, percent }) => `${categoria} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="total"
                  >
                    {estadisticasGenerales.gastosCategoria.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Acceso Rápido</CardTitle>
            <CardDescription className="text-sm">Navega a las diferentes secciones del sistema</CardDescription>
          </CardHeader>
          <CardContent className="p-3 md:p-6">
            <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              <Link
                href="/inventario"
                className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent transition-colors"
              >
                <Package className="h-6 w-6 md:h-8 md:w-8 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm md:text-base">Inventario</p>
                  <p className="text-xs md:text-sm text-muted-foreground">Gestionar mercadería</p>
                </div>
              </Link>
              <Link
                href="/gastos"
                className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent transition-colors"
              >
                <TrendingDown className="h-6 w-6 md:h-8 md:w-8 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm md:text-base">Gastos</p>
                  <p className="text-xs md:text-sm text-muted-foreground">Registrar egresos</p>
                </div>
              </Link>
              <Link
                href="/estadisticas"
                className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent transition-colors"
              >
                <TrendingUp className="h-6 w-6 md:h-8 md:w-8 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm md:text-base">Estadísticas</p>
                  <p className="text-xs md:text-sm text-muted-foreground">Ver reportes</p>
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
