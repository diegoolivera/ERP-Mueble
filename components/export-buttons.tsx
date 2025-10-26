"use client"

import { Button } from "@/components/ui/button"
import { Download, FileSpreadsheet, FileText } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { exportToExcel, exportToPDF } from "@/lib/export-utils"

interface ExportButtonsProps<T extends Record<string, any>> {
  data: T[]
  columns: { key: keyof T; label: string }[]
  filename: string
  title: string
}

export function ExportButtons<T extends Record<string, any>>({
  data,
  columns,
  filename,
  title,
}: ExportButtonsProps<T>) {
  const handleExportExcel = () => {
    exportToExcel(data, columns, filename)
  }

  const handleExportPDF = () => {
    exportToPDF(data, columns, filename, title)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Download className="h-4 w-4" />
          Exportar
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleExportExcel} className="gap-2">
          <FileSpreadsheet className="h-4 w-4" />
          Exportar a Excel
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportPDF} className="gap-2">
          <FileText className="h-4 w-4" />
          Exportar a PDF
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
