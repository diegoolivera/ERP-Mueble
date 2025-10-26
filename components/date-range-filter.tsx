"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"

export type DatePreset = "hoy" | "ayer" | "semana" | "mes" | "personalizado"

export interface DateRange {
  from: Date | undefined
  to: Date | undefined
}

interface DateRangeFilterProps {
  value: DateRange
  onChange: (range: DateRange) => void
  className?: string
}

export function DateRangeFilter({ value, onChange, className }: DateRangeFilterProps) {
  const [preset, setPreset] = useState<DatePreset>("mes")

  const applyPreset = (presetValue: DatePreset) => {
    setPreset(presetValue)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    switch (presetValue) {
      case "hoy":
        onChange({ from: today, to: today })
        break
      case "ayer":
        const yesterday = new Date(today)
        yesterday.setDate(yesterday.getDate() - 1)
        onChange({ from: yesterday, to: yesterday })
        break
      case "semana":
        const weekAgo = new Date(today)
        weekAgo.setDate(weekAgo.getDate() - 7)
        onChange({ from: weekAgo, to: today })
        break
      case "mes":
        const monthAgo = new Date(today)
        monthAgo.setMonth(monthAgo.getMonth() - 1)
        onChange({ from: monthAgo, to: today })
        break
      case "personalizado":
        // Keep current values
        break
    }
  }

  return (
    <div className={cn("flex flex-col gap-2 sm:flex-row", className)}>
      <Select value={preset} onValueChange={(v) => applyPreset(v as DatePreset)}>
        <SelectTrigger className="w-full sm:w-[180px]">
          <SelectValue placeholder="Período" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="hoy">Hoy</SelectItem>
          <SelectItem value="ayer">Ayer</SelectItem>
          <SelectItem value="semana">Última semana</SelectItem>
          <SelectItem value="mes">Último mes</SelectItem>
          <SelectItem value="personalizado">Personalizado</SelectItem>
        </SelectContent>
      </Select>

      {preset === "personalizado" && (
        <>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full sm:w-[200px] justify-start text-left font-normal",
                  !value.from && "text-muted-foreground",
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {value.from ? format(value.from, "dd/MM/yyyy", { locale: es }) : "Fecha desde"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={value.from}
                onSelect={(date) => onChange({ ...value, from: date })}
                initialFocus
                locale={es}
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full sm:w-[200px] justify-start text-left font-normal",
                  !value.to && "text-muted-foreground",
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {value.to ? format(value.to, "dd/MM/yyyy", { locale: es }) : "Fecha hasta"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={value.to}
                onSelect={(date) => onChange({ ...value, to: date })}
                initialFocus
                locale={es}
              />
            </PopoverContent>
          </Popover>
        </>
      )}
    </div>
  )
}

// Helper function to filter data by date range
export function filterByDateRange<T extends { fecha: string }>(data: T[], range: DateRange): T[] {
  if (!range.from && !range.to) return data

  return data.filter((item) => {
    const itemDate = new Date(item.fecha)
    itemDate.setHours(0, 0, 0, 0)

    if (range.from && range.to) {
      return itemDate >= range.from && itemDate <= range.to
    } else if (range.from) {
      return itemDate >= range.from
    } else if (range.to) {
      return itemDate <= range.to
    }
    return true
  })
}
