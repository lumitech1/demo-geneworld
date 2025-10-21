"use client"
import { X } from "lucide-react"

interface Product {
  slug: string
  name: string
  target: string
  ingredients: string
  usage: string
  volume: string
  price: string
}

interface CompareTableProps {
  selectedProducts?: Product[]
  onRemove?: (slug: string) => void
}

export function CompareTable({ selectedProducts = [], onRemove }: CompareTableProps) {
  const mockProducts: Product[] = [
    {
      slug: "medigen",
      name: "Medigen",
      target: "Phục hồi, dưỡng ẩm",
      ingredients: "Peptide, Hyaluronic Acid",
      usage: "Sáng & tối",
      volume: "30ml",
      price: "Liên hệ",
    },
    {
      slug: "m-factor",
      name: "M-Factor",
      target: "Chống lão hoá",
      ingredients: "Retinol, Vitamin C",
      usage: "Tối",
      volume: "15ml",
      price: "Liên hệ",
    },
  ]

  const products = selectedProducts.length > 0 ? selectedProducts : mockProducts

  const columns = ["Tên", "Mục tiêu", "Thành phần chính", "Cách dùng", "Dung tích", "Giá"]

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b-2 border-border">
            {columns.map((col) => (
              <th key={col} className="text-left py-4 px-4 font-serif font-bold text-ink bg-muted">
                {col}
              </th>
            ))}
            <th className="py-4 px-4 bg-muted"></th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.slug} className="border-b border-border hover:bg-muted/50 transition-smooth">
              <td className="py-4 px-4 font-medium text-ink">{product.name}</td>
              <td className="py-4 px-4 text-muted-foreground">{product.target}</td>
              <td className="py-4 px-4 text-muted-foreground text-sm">{product.ingredients}</td>
              <td className="py-4 px-4 text-muted-foreground">{product.usage}</td>
              <td className="py-4 px-4 text-muted-foreground">{product.volume}</td>
              <td className="py-4 px-4 font-medium text-gold">{product.price}</td>
              <td className="py-4 px-4">
                {onRemove && (
                  <button
                    onClick={() => onRemove(product.slug)}
                    className="p-1 hover:bg-red-100 rounded transition-smooth"
                    aria-label="Remove product"
                  >
                    <X className="w-4 h-4 text-red-500" />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
