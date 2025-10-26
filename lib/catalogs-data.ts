"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

// Interfaces
export interface Categoria {
  id: string
  nombre: string
  descripcion: string
  activo: boolean
}

export interface Estado {
  id: string
  nombre: string
  tipo: "venta" | "pedido" | "general"
  color: string
  activo: boolean
}

export interface MetodoPago {
  id: string
  nombre: string
  comision: number
  activo: boolean
}

export interface TipoGasto {
  id: string
  nombre: string
  descripcion: string
  activo: boolean
}

export interface UnidadMedida {
  id: string
  nombre: string
  simbolo: string
  tipo: "longitud" | "peso" | "volumen" | "unidad"
  activo: boolean
}

export interface Proveedor {
  id: string
  nombre: string
  contacto: string
  telefono: string
  email: string
  direccion: string
  activo: boolean
}

export interface Material {
  id: string
  nombre: string
  tipo: "madera" | "metal" | "tela" | "cuero" | "plastico" | "vidrio" | "otro"
  descripcion: string
  activo: boolean
}

// Store
interface CatalogsState {
  categorias: Categoria[]
  estados: Estado[]
  metodosPago: MetodoPago[]
  tiposGasto: TipoGasto[]
  unidadesMedida: UnidadMedida[]
  proveedores: Proveedor[]
  materiales: Material[]

  // Categorías
  addCategoria: (categoria: Omit<Categoria, "id">) => void
  updateCategoria: (id: string, categoria: Partial<Categoria>) => void
  deleteCategoria: (id: string) => void

  // Estados
  addEstado: (estado: Omit<Estado, "id">) => void
  updateEstado: (id: string, estado: Partial<Estado>) => void
  deleteEstado: (id: string) => void

  // Métodos de Pago
  addMetodoPago: (metodo: Omit<MetodoPago, "id">) => void
  updateMetodoPago: (id: string, metodo: Partial<MetodoPago>) => void
  deleteMetodoPago: (id: string) => void

  // Tipos de Gasto
  addTipoGasto: (tipo: Omit<TipoGasto, "id">) => void
  updateTipoGasto: (id: string, tipo: Partial<TipoGasto>) => void
  deleteTipoGasto: (id: string) => void

  // Unidades de Medida
  addUnidadMedida: (unidad: Omit<UnidadMedida, "id">) => void
  updateUnidadMedida: (id: string, unidad: Partial<UnidadMedida>) => void
  deleteUnidadMedida: (id: string) => void

  // Proveedores
  addProveedor: (proveedor: Omit<Proveedor, "id">) => void
  updateProveedor: (id: string, proveedor: Partial<Proveedor>) => void
  deleteProveedor: (id: string) => void

  // Materiales
  addMaterial: (material: Omit<Material, "id">) => void
  updateMaterial: (id: string, material: Partial<Material>) => void
  deleteMaterial: (id: string) => void
}

// Datos iniciales
const categoriasIniciales: Categoria[] = [
  { id: "1", nombre: "Sala", descripcion: "Muebles para sala de estar", activo: true },
  { id: "2", nombre: "Comedor", descripcion: "Mesas y sillas de comedor", activo: true },
  { id: "3", nombre: "Dormitorio", descripcion: "Camas, mesas de luz, etc.", activo: true },
  { id: "4", nombre: "Oficina", descripcion: "Escritorios y sillas de oficina", activo: true },
]

const estadosIniciales: Estado[] = [
  { id: "1", nombre: "Completada", tipo: "venta", color: "#22c55e", activo: true },
  { id: "2", nombre: "Pendiente", tipo: "venta", color: "#eab308", activo: true },
  { id: "3", nombre: "Cancelada", tipo: "venta", color: "#ef4444", activo: true },
]

const metodosPagoIniciales: MetodoPago[] = [
  { id: "1", nombre: "Efectivo", comision: 0, activo: true },
  { id: "2", nombre: "Transferencia", comision: 0, activo: true },
  { id: "3", nombre: "Tarjeta de Crédito", comision: 3.5, activo: true },
  { id: "4", nombre: "Tarjeta de Débito", comision: 1.5, activo: true },
]

const tiposGastoIniciales: TipoGasto[] = [
  { id: "1", nombre: "Fijo", descripcion: "Gastos fijos mensuales (alquiler, sueldos, etc.)", activo: true },
  { id: "2", nombre: "Variable", descripcion: "Gastos variables del mes", activo: true },
  { id: "3", nombre: "Mercadería", descripcion: "Compra de productos para venta", activo: true },
  { id: "4", nombre: "Marketing", descripcion: "Publicidad y promoción", activo: true },
]

const unidadesMedidaIniciales: UnidadMedida[] = [
  { id: "1", nombre: "Metro", simbolo: "m", tipo: "longitud", activo: true },
  { id: "2", nombre: "Centímetro", simbolo: "cm", tipo: "longitud", activo: true },
  { id: "3", nombre: "Kilogramo", simbolo: "kg", tipo: "peso", activo: true },
  { id: "4", nombre: "Unidad", simbolo: "un", tipo: "unidad", activo: true },
]

const proveedoresIniciales: Proveedor[] = [
  {
    id: "1",
    nombre: "Muebles del Norte",
    contacto: "Juan Pérez",
    telefono: "+54 11 4567-8901",
    email: "contacto@mueblesdelnorte.com",
    direccion: "Av. Libertador 1234, CABA",
    activo: true,
  },
  {
    id: "2",
    nombre: "Maderas Premium",
    contacto: "María González",
    telefono: "+54 11 4567-8902",
    email: "ventas@maderaspremium.com",
    direccion: "Calle Falsa 567, CABA",
    activo: true,
  },
  {
    id: "3",
    nombre: "Oficina Total",
    contacto: "Carlos Rodríguez",
    telefono: "+54 11 4567-8903",
    email: "info@oficinatotal.com",
    direccion: "Av. Corrientes 890, CABA",
    activo: true,
  },
]

const materialesIniciales: Material[] = [
  { id: "1", nombre: "Roble", tipo: "madera", descripcion: "Madera de roble natural", activo: true },
  { id: "2", nombre: "Pino", tipo: "madera", descripcion: "Madera de pino tratada", activo: true },
  { id: "3", nombre: "Acero Inoxidable", tipo: "metal", descripcion: "Acero inoxidable pulido", activo: true },
  { id: "4", nombre: "Cuero Sintético", tipo: "cuero", descripcion: "Cuero ecológico", activo: true },
  { id: "5", nombre: "Tela Microfibra", tipo: "tela", descripcion: "Tela resistente antimanchas", activo: true },
]

export const useCatalogs = create<CatalogsState>()(
  persist(
    (set) => ({
      categorias: categoriasIniciales,
      estados: estadosIniciales,
      metodosPago: metodosPagoIniciales,
      tiposGasto: tiposGastoIniciales,
      unidadesMedida: unidadesMedidaIniciales,
      proveedores: proveedoresIniciales,
      materiales: materialesIniciales,

      // Categorías
      addCategoria: (categoria) =>
        set((state) => ({
          categorias: [...state.categorias, { ...categoria, id: Date.now().toString() }],
        })),
      updateCategoria: (id, categoria) =>
        set((state) => ({
          categorias: state.categorias.map((c) => (c.id === id ? { ...c, ...categoria } : c)),
        })),
      deleteCategoria: (id) =>
        set((state) => ({
          categorias: state.categorias.filter((c) => c.id !== id),
        })),

      // Estados
      addEstado: (estado) =>
        set((state) => ({
          estados: [...state.estados, { ...estado, id: Date.now().toString() }],
        })),
      updateEstado: (id, estado) =>
        set((state) => ({
          estados: state.estados.map((e) => (e.id === id ? { ...e, ...estado } : e)),
        })),
      deleteEstado: (id) =>
        set((state) => ({
          estados: state.estados.filter((e) => e.id !== id),
        })),

      // Métodos de Pago
      addMetodoPago: (metodo) =>
        set((state) => ({
          metodosPago: [...state.metodosPago, { ...metodo, id: Date.now().toString() }],
        })),
      updateMetodoPago: (id, metodo) =>
        set((state) => ({
          metodosPago: state.metodosPago.map((m) => (m.id === id ? { ...m, ...metodo } : m)),
        })),
      deleteMetodoPago: (id) =>
        set((state) => ({
          metodosPago: state.metodosPago.filter((m) => m.id !== id),
        })),

      // Tipos de Gasto
      addTipoGasto: (tipo) =>
        set((state) => ({
          tiposGasto: [...state.tiposGasto, { ...tipo, id: Date.now().toString() }],
        })),
      updateTipoGasto: (id, tipo) =>
        set((state) => ({
          tiposGasto: state.tiposGasto.map((t) => (t.id === id ? { ...t, ...tipo } : t)),
        })),
      deleteTipoGasto: (id) =>
        set((state) => ({
          tiposGasto: state.tiposGasto.filter((t) => t.id !== id),
        })),

      // Unidades de Medida
      addUnidadMedida: (unidad) =>
        set((state) => ({
          unidadesMedida: [...state.unidadesMedida, { ...unidad, id: Date.now().toString() }],
        })),
      updateUnidadMedida: (id, unidad) =>
        set((state) => ({
          unidadesMedida: state.unidadesMedida.map((u) => (u.id === id ? { ...u, ...unidad } : u)),
        })),
      deleteUnidadMedida: (id) =>
        set((state) => ({
          unidadesMedida: state.unidadesMedida.filter((u) => u.id !== id),
        })),

      // Proveedores
      addProveedor: (proveedor) =>
        set((state) => ({
          proveedores: [...state.proveedores, { ...proveedor, id: Date.now().toString() }],
        })),
      updateProveedor: (id, proveedor) =>
        set((state) => ({
          proveedores: state.proveedores.map((p) => (p.id === id ? { ...p, ...proveedor } : p)),
        })),
      deleteProveedor: (id) =>
        set((state) => ({
          proveedores: state.proveedores.filter((p) => p.id !== id),
        })),

      // Materiales
      addMaterial: (material) =>
        set((state) => ({
          materiales: [...state.materiales, { ...material, id: Date.now().toString() }],
        })),
      updateMaterial: (id, material) =>
        set((state) => ({
          materiales: state.materiales.map((m) => (m.id === id ? { ...m, ...material } : m)),
        })),
      deleteMaterial: (id) =>
        set((state) => ({
          materiales: state.materiales.filter((m) => m.id !== id),
        })),
    }),
    {
      name: "catalogs-storage",
    },
  ),
)
