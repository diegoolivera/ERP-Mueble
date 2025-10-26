export interface Mueble {
  id: string
  nombre: string
  categoria: string
  precio: number
  stock: number
  imagen: string
  proveedor: string
  fechaIngreso: string
}

export interface Gasto {
  id: string
  concepto: string
  categoria: string
  monto: number
  fecha: string
  metodoPago: string
}

export interface Venta {
  id: string
  muebleId: string
  muebleNombre: string
  cantidad: number
  precioUnitario: number
  total: number
  cliente: string
  fecha: string
  metodoPago: string
  estado: "Completada" | "Pendiente" | "Cancelada"
}

export interface VentaMensual {
  mes: string
  ventas: number
  gastos: number
}

export const muebles: Mueble[] = [
  {
    id: "1",
    nombre: "Sofá Moderno 3 Plazas",
    categoria: "Sala",
    precio: 45000,
    stock: 8,
    imagen: "/modern-sofa.png",
    proveedor: "Muebles del Norte",
    fechaIngreso: "2025-01-15",
  },
  {
    id: "2",
    nombre: "Mesa de Comedor Extensible",
    categoria: "Comedor",
    precio: 32000,
    stock: 5,
    imagen: "/elegant-dining-table.png",
    proveedor: "Maderas Premium",
    fechaIngreso: "2025-02-01",
  },
  {
    id: "3",
    nombre: "Cama King Size con Cabecera",
    categoria: "Dormitorio",
    precio: 58000,
    stock: 3,
    imagen: "/king-bed.jpg",
    proveedor: "Muebles del Norte",
    fechaIngreso: "2025-01-20",
  },
  {
    id: "4",
    nombre: "Escritorio Ejecutivo",
    categoria: "Oficina",
    precio: 28000,
    stock: 12,
    imagen: "/executive-desk.jpg",
    proveedor: "Oficina Total",
    fechaIngreso: "2025-02-10",
  },
  {
    id: "5",
    nombre: "Silla Ergonómica",
    categoria: "Oficina",
    precio: 15000,
    stock: 20,
    imagen: "/ergonomic-chair.png",
    proveedor: "Oficina Total",
    fechaIngreso: "2025-02-15",
  },
  {
    id: "6",
    nombre: "Biblioteca Modular",
    categoria: "Sala",
    precio: 38000,
    stock: 6,
    imagen: "/cozy-bookshelf.png",
    proveedor: "Maderas Premium",
    fechaIngreso: "2025-01-25",
  },
  {
    id: "7",
    nombre: "Juego de Sillas Comedor (6 unidades)",
    categoria: "Comedor",
    precio: 24000,
    stock: 4,
    imagen: "/various-dining-chairs.png",
    proveedor: "Maderas Premium",
    fechaIngreso: "2025-02-05",
  },
  {
    id: "8",
    nombre: "Cómoda 6 Cajones",
    categoria: "Dormitorio",
    precio: 22000,
    stock: 7,
    imagen: "/wooden-dresser.png",
    proveedor: "Muebles del Norte",
    fechaIngreso: "2025-02-12",
  },
]

export const gastos: Gasto[] = [
  {
    id: "1",
    concepto: "Alquiler Local Comercial",
    categoria: "Fijo",
    monto: 85000,
    fecha: "2025-10-01",
    metodoPago: "Transferencia",
  },
  {
    id: "2",
    concepto: "Servicios (Luz, Agua, Internet)",
    categoria: "Fijo",
    monto: 12500,
    fecha: "2025-10-05",
    metodoPago: "Débito Automático",
  },
  {
    id: "3",
    concepto: "Compra Mercadería - Muebles del Norte",
    categoria: "Mercadería",
    monto: 320000,
    fecha: "2025-10-08",
    metodoPago: "Transferencia",
  },
  {
    id: "4",
    concepto: "Salarios Empleados",
    categoria: "Fijo",
    monto: 180000,
    fecha: "2025-10-10",
    metodoPago: "Transferencia",
  },
  {
    id: "5",
    concepto: "Publicidad Facebook Ads",
    categoria: "Marketing",
    monto: 25000,
    fecha: "2025-10-12",
    metodoPago: "Tarjeta de Crédito",
  },
  {
    id: "6",
    concepto: "Compra Mercadería - Maderas Premium",
    categoria: "Mercadería",
    monto: 280000,
    fecha: "2025-10-15",
    metodoPago: "Transferencia",
  },
  {
    id: "7",
    concepto: "Mantenimiento Local",
    categoria: "Variable",
    monto: 18000,
    fecha: "2025-10-18",
    metodoPago: "Efectivo",
  },
  {
    id: "8",
    concepto: "Seguro Comercial",
    categoria: "Fijo",
    monto: 15000,
    fecha: "2025-10-20",
    metodoPago: "Transferencia",
  },
]

export const ventas: Venta[] = [
  {
    id: "1",
    muebleId: "1",
    muebleNombre: "Sofá Moderno 3 Plazas",
    cantidad: 2,
    precioUnitario: 45000,
    total: 90000,
    cliente: "María González",
    fecha: "2025-10-22",
    metodoPago: "Transferencia",
    estado: "Completada",
  },
  {
    id: "2",
    muebleId: "4",
    muebleNombre: "Escritorio Ejecutivo",
    cantidad: 3,
    precioUnitario: 28000,
    total: 84000,
    cliente: "Empresa Tech Solutions",
    fecha: "2025-10-21",
    metodoPago: "Transferencia",
    estado: "Completada",
  },
  {
    id: "3",
    muebleId: "5",
    muebleNombre: "Silla Ergonómica",
    cantidad: 8,
    precioUnitario: 15000,
    total: 120000,
    cliente: "Empresa Tech Solutions",
    fecha: "2025-10-21",
    metodoPago: "Transferencia",
    estado: "Completada",
  },
  {
    id: "4",
    muebleId: "3",
    muebleNombre: "Cama King Size con Cabecera",
    cantidad: 1,
    precioUnitario: 58000,
    total: 58000,
    cliente: "Carlos Rodríguez",
    fecha: "2025-10-20",
    metodoPago: "Tarjeta de Crédito",
    estado: "Completada",
  },
  {
    id: "5",
    muebleId: "2",
    muebleNombre: "Mesa de Comedor Extensible",
    cantidad: 1,
    precioUnitario: 32000,
    total: 32000,
    cliente: "Ana Martínez",
    fecha: "2025-10-19",
    metodoPago: "Efectivo",
    estado: "Completada",
  },
  {
    id: "6",
    muebleId: "7",
    muebleNombre: "Juego de Sillas Comedor (6 unidades)",
    cantidad: 1,
    precioUnitario: 24000,
    total: 24000,
    cliente: "Ana Martínez",
    fecha: "2025-10-19",
    metodoPago: "Efectivo",
    estado: "Completada",
  },
  {
    id: "7",
    muebleId: "6",
    muebleNombre: "Biblioteca Modular",
    cantidad: 2,
    precioUnitario: 38000,
    total: 76000,
    cliente: "Biblioteca Municipal",
    fecha: "2025-10-18",
    metodoPago: "Transferencia",
    estado: "Completada",
  },
  {
    id: "8",
    muebleId: "8",
    muebleNombre: "Cómoda 6 Cajones",
    cantidad: 1,
    precioUnitario: 22000,
    total: 22000,
    cliente: "Pedro Sánchez",
    fecha: "2025-10-17",
    metodoPago: "Tarjeta de Débito",
    estado: "Completada",
  },
  {
    id: "9",
    muebleId: "1",
    muebleNombre: "Sofá Moderno 3 Plazas",
    cantidad: 1,
    precioUnitario: 45000,
    total: 45000,
    cliente: "Laura Fernández",
    fecha: "2025-10-16",
    metodoPago: "Transferencia",
    estado: "Completada",
  },
  {
    id: "10",
    muebleId: "5",
    muebleNombre: "Silla Ergonómica",
    cantidad: 4,
    precioUnitario: 15000,
    total: 60000,
    cliente: "Estudio Contable López",
    fecha: "2025-10-15",
    metodoPago: "Transferencia",
    estado: "Completada",
  },
  {
    id: "11",
    muebleId: "4",
    muebleNombre: "Escritorio Ejecutivo",
    cantidad: 1,
    precioUnitario: 28000,
    total: 28000,
    cliente: "Jorge Ramírez",
    fecha: "2025-10-14",
    metodoPago: "Tarjeta de Crédito",
    estado: "Pendiente",
  },
  {
    id: "12",
    muebleId: "3",
    muebleNombre: "Cama King Size con Cabecera",
    cantidad: 2,
    precioUnitario: 58000,
    total: 116000,
    cliente: "Hotel Boutique Central",
    fecha: "2025-10-13",
    metodoPago: "Transferencia",
    estado: "Completada",
  },
]

export const ventasMensuales: VentaMensual[] = [
  { mes: "Abr", ventas: 580000, gastos: 420000 },
  { mes: "May", ventas: 620000, gastos: 450000 },
  { mes: "Jun", ventas: 750000, gastos: 480000 },
  { mes: "Jul", ventas: 680000, gastos: 460000 },
  { mes: "Ago", ventas: 820000, gastos: 510000 },
  { mes: "Sep", ventas: 890000, gastos: 530000 },
  { mes: "Oct", ventas: 950000, gastos: 555000 },
]

export const estadisticasGenerales = {
  ventasMes: 950000,
  gastosMes: 555000,
  gananciasMes: 395000,
  stockTotal: 65,
  productosActivos: 8,
  gastosCategoria: [
    { categoria: "Fijo", total: 292500 },
    { categoria: "Mercadería", total: 600000 },
    { categoria: "Marketing", total: 25000 },
    { categoria: "Variable", total: 18000 },
  ],
}
