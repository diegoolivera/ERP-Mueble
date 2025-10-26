"use client"

import { Home, Package, TrendingDown, BarChart3, ShoppingCart, Settings, LogOut } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import { useSystemConfig } from "@/lib/system-config"

const menuItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Inventario", url: "/inventario", icon: Package },
  { title: "Ventas", url: "/ventas", icon: ShoppingCart },
  { title: "Gastos", url: "/gastos", icon: TrendingDown },
  { title: "Estadísticas", url: "/estadisticas", icon: BarChart3 },
  { title: "Configuración", url: "/configuracion", icon: Settings }
]

export function AppSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { usuario, logout } = useAuth()
  const { config } = useSystemConfig()
  const { open, toggleSidebar, setOpen } = useSidebar()

  const handleNavigate = (url: string) => {
    router.push(url)
    
    
    if (!open) {
     toggleSidebar()
    }
  }

  const handleLogout = () => {
    logout()
    router.push("/login")
    if (open === true) {
       toggleSidebar()
    }
  }

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Package className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">{config.nombre}</p>
            <p className="text-xs text-muted-foreground">Sistema de Gestión</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menú Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <button
                      onClick={() => handleNavigate(item.url)}
                      className="flex items-center gap-2 w-full text-left"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {usuario?.rol === "admin" && (
          <SidebarGroup>
            <SidebarGroupLabel>Administración</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={pathname === "/admin"}>
                    <button
                      onClick={() => handleNavigate("/admin")}
                      className="flex items-center gap-2 w-full text-left"
                    >
                      <Settings className="h-4 w-4" />
                      <span>Catálogos</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={handleLogout}>
          <LogOut className="h-4 w-4 mr-2" />
          Cerrar Sesión
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}
