import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

// Export to Excel (CSV format)
export function exportToExcel<T extends Record<string, any>>(
  data: T[],
  columns: { key: keyof T; label: string }[],
  filename: string,
) {
  // Create CSV header
  const headers = columns.map((col) => col.label).join(",")

  // Create CSV rows
  const rows = data.map((item) => {
    return columns
      .map((col) => {
        const value = item[col.key]
        // Escape commas and quotes
        const stringValue = String(value ?? "")
        if (stringValue.includes(",") || stringValue.includes('"')) {
          return `"${stringValue.replace(/"/g, '""')}"`
        }
        return stringValue
      })
      .join(",")
  })

  // Combine header and rows
  const csv = [headers, ...rows].join("\n")

  // Create blob and download
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)
  link.setAttribute("href", url)
  link.setAttribute("download", `${filename}.csv`)
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Export to PDF
export function exportToPDF<T extends Record<string, any>>(
  data: T[],
  columns: { key: keyof T; label: string }[],
  filename: string,
  title: string,
) {
  const doc = new jsPDF()

  // Add title
  doc.setFontSize(16)
  doc.text(title, 14, 15)

  // Add date
  doc.setFontSize(10)
  doc.text(`Fecha: ${new Date().toLocaleDateString("es-AR")}`, 14, 22)

  // Prepare table data
  const headers = columns.map((col) => col.label)
  const rows = data.map((item) => columns.map((col) => String(item[col.key] ?? "")))

  // Add table
  autoTable(doc, {
    head: [headers],
    body: rows,
    startY: 28,
    styles: {
      fontSize: 8,
      cellPadding: 2,
    },
    headStyles: {
      fillColor: [14, 165, 233],
      textColor: 255,
      fontStyle: "bold",
    },
    alternateRowStyles: {
      fillColor: [245, 247, 250],
    },
  })

  // Save PDF
  doc.save(`${filename}.pdf`)
}
