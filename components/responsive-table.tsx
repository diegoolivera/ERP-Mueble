"use client"

import type React from "react"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MoreVertical } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Column<T> {
  key: keyof T | string
  label: string
  render?: (item: T) => React.ReactNode
  className?: string
  mobileLabel?: string
}

interface ResponsiveTableProps<T> {
  data: T[]
  columns: Column<T>[]
  onEdit?: (item: T) => void
  onDelete?: (item: T) => void
  getItemId?: (item: T) => string | number
  emptyMessage?: string
}

export function ResponsiveTable<T>({
  data,
  columns,
  onEdit,
  onDelete,
  getItemId = (item: T) => {
    if (item && typeof item === "object" && "id" in item) {
      return (item as any).id
    }
    return Math.random().toString(36)
  },
  emptyMessage = "No hay datos disponibles",
}: ResponsiveTableProps<T>) {
  const getValue = (item: T, key: keyof T | string) => {
    if (typeof key === "string" && key.includes(".")) {
      const keys = key.split(".")
      let value: any = item
      for (const k of keys) {
        value = value?.[k]
      }
      return value
    }
    return item[key as keyof T]
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column.key.toString()} className={column.className}>
                  {column.label}
                </TableHead>
              ))}
              {(onEdit || onDelete) && <TableHead className="text-right">Acciones</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length + (onEdit || onDelete ? 1 : 0)} className="text-center py-8">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <p>{emptyMessage}</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              data.map((item) => (
                <TableRow key={getItemId(item)}>
                  {columns.map((column) => (
                    <TableCell key={column.key.toString()} className={column.className}>
                      {column.render ? column.render(item) : String(getValue(item, column.key) ?? "")}
                    </TableCell>
                  ))}
                  {(onEdit || onDelete) && (
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {onEdit && <DropdownMenuItem onClick={() => onEdit(item)}>Editar</DropdownMenuItem>}
                          {onDelete && (
                            <DropdownMenuItem onClick={() => onDelete(item)} className="text-destructive">
                              Eliminar
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {data.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">{emptyMessage}</CardContent>
          </Card>
        ) : (
          data.map((item) => (
            <Card key={getItemId(item)}>
              <CardContent className="p-4 space-y-3">
                {columns.map((column) => (
                  <div key={column.key.toString()} className="flex justify-between items-start gap-2">
                    <span className="text-sm font-medium text-muted-foreground">
                      {column.mobileLabel || column.label}:
                    </span>
                    <span className="text-sm text-right flex-1">
                      {column.render ? column.render(item) : String(getValue(item, column.key) ?? "")}
                    </span>
                  </div>
                ))}
                {(onEdit || onDelete) && (
                  <div className="flex gap-2 pt-2 border-t">
                    {onEdit && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-transparent"
                        onClick={() => onEdit(item)}
                      >
                        Editar
                      </Button>
                    )}
                    {onDelete && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-transparent"
                        onClick={() => onDelete(item)}
                      >
                        Eliminar
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </>
  )
}
