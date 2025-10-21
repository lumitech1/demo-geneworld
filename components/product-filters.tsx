"use client"

import { useState } from "react"
import { ChevronDown, Search } from "lucide-react"

interface ProductFiltersProps {
  onFilterChange?: (filters: Record<string, string[]>) => void
}

export function ProductFilters({ onFilterChange }: ProductFiltersProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [expandedFilters, setExpandedFilters] = useState<Record<string, boolean>>({})

  const filters = {
    "Loại da": ["Da dầu", "Da khô", "Da hỗn hợp", "Da nhạy cảm"],
    "Mục tiêu": ["Dưỡng ẩm", "Làm sáng", "Chống lão hóa", "Phục hồi"],
    "Giai đoạn phục hồi": ["Ngay sau thủ thuật", "1-3 ngày", "1-2 tuần", "Dài hạn"],
    "Dung tích": ["30ml", "50ml", "100ml", "200ml"],
  }

  const toggleFilter = (filterName: string) => {
    setExpandedFilters((prev) => ({
      ...prev,
      [filterName]: !prev[filterName],
    }))
  }

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      {/* Filters */}
      <div className="space-y-4">
        {Object.entries(filters).map(([filterName, options]) => (
          <div key={filterName} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleFilter(filterName)}
              className="w-full px-4 py-3 flex items-center justify-between hover:bg-muted transition-smooth"
            >
              <span className="font-medium text-ink">{filterName}</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${expandedFilters[filterName] ? "rotate-180" : ""}`}
              />
            </button>

            {expandedFilters[filterName] && (
              <div className="px-4 py-3 bg-muted space-y-2 border-t border-border">
                {options.map((option) => (
                  <label key={option} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-border" />
                    <span className="text-sm text-foreground">{option}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Sort */}
      <div>
        <label className="block text-sm font-medium text-ink mb-2">Sắp xếp</label>
        <select className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent">
          <option>Phổ biến</option>
          <option>Mới nhất</option>
          <option>Giá thấp đến cao</option>
          <option>Giá cao đến thấp</option>
        </select>
      </div>
    </div>
  )
}
