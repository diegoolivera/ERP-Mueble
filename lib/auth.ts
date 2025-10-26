"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Usuario {
  id: string
  nombre: string
  email: string
  rol: "admin" | "vendedor" | "gerente"
  activo: boolean
}

interface AuthState {
  usuario: Usuario | null
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
}

// Usuarios de prueba
const usuariosMock: (Usuario & { password: string })[] = [
  {
    id: "1",
    nombre: "Admin Principal",
    email: "12345678",
    password: "admin123",
    rol: "admin",
    activo: true,
  },
  {
    id: "2",
    nombre: "Juan Vendedor",
    email: "vendedor@muebleria.com",
    password: "vendedor123",
    rol: "vendedor",
    activo: true,
  },
  {
    id: "3",
    nombre: "María Gerente",
    email: "gerente@muebleria.com",
    password: "gerente123",
    rol: "gerente",
    activo: true,
  },
]

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      usuario: null,
      isAuthenticated: false,
      login: (email: string, password: string) => {
        const usuario = usuariosMock.find((u) => u.email === email && u.password === password && u.activo)
        if (usuario) {
          const { password: _, ...usuarioSinPassword } = usuario
          set({ usuario: usuarioSinPassword, isAuthenticated: true })
          return true
        }
        return false
      },
      logout: () => set({ usuario: null, isAuthenticated: false }),
    }),
    {
      name: "auth-storage",
    },
  ),
)

export { usuariosMock }
