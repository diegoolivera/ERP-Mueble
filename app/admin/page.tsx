"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Tag, CreditCard, DollarSign, Ruler, Users, PackageIcon } from "lucide-react"
import Link from "next/link"

const adminSections = [
  {
    title: "Categorías",
    description: "Gestionar categorías de productos",
    icon: Tag,
    href: "/admin/categorias",
    color: "text-blue-600",
  },
  {
    title: "Estados",
    description: "Configurar estados de ventas y pedidos",
    icon: Settings,
    href: "/admin/estados",
    color: "text-green-600",
  },
  {
    title: "Métodos de Pago",
    description: "Administrar formas de pago",
    icon: CreditCard,
    href: "/admin/metodos-pago",
    color: "text-purple-600",
  },
  {
    title: "Tipos de Gasto",
    description: "Categorías de gastos del negocio",
    icon: DollarSign,
    href: "/admin/tipos-gasto",
    color: "text-red-600",
  },
  {
    title: "Unidades de Medida",
    description: "Gestionar unidades (m, cm, kg, etc.)",
    icon: Ruler,
    href: "/admin/unidades",
    color: "text-orange-600",
  },
  {
    title: "Proveedores",
    description: "Administrar proveedores de mercadería",
    icon: Users,
    href: "/admin/proveedores",
    color: "text-teal-600",
  },
  {
    title: "Materiales",
    description: "Tipos de materiales y acabados",
    icon: PackageIcon,
    href: "/admin/materiales",
    color: "text-indigo-600",
  },
  {
    title: "Usuarios",
    description: "Gestionar usuarios del sistema",
    icon: Users,
    href: "/admin/usuarios",
    color: "text-pink-600",
  },
]

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Panel de Administración</h1>
          <p className="text-muted-foreground mt-1">Configuración y gestión de catálogos del sistema</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {adminSections.map((section) => (
            <Link key={section.href} href={section.href}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div
                    className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-2 ${section.color}`}
                  >
                    <section.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{section.title}</CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Información del Sistema</CardTitle>
            <CardDescription>Detalles sobre la configuración actual</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Versión del Sistema</p>
                <p className="text-2xl font-bold">v1.0.0</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Última Actualización</p>
                <p className="text-2xl font-bold">Oct 2025</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Módulos Activos</p>
                <p className="text-2xl font-bold">8</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
