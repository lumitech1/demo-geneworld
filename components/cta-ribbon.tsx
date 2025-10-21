"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function CTARibbon() {
  const [isExpanded, setIsExpanded] = useState(false)

  const ctaOptions = [
    { label: "Tư vấn sản phẩm", href: "/product-finder", icon: "💡" },
    { label: "Đặt lịch demo", href: "/book-demo", icon: "📅" },
    { label: "Trở thành đối tác", href: "/for-spa", icon: "🤝" },
  ]

  return (
    <div className="fixed right-6 bottom-24 z-40 flex flex-col gap-2">
      {isExpanded && (
        <div className="flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {ctaOptions.map((option) => (
            <a
              key={option.href}
              href={option.href}
              className="bg-gold text-ink px-4 py-3 rounded-lg font-medium text-sm hover:bg-gold/90 transition-smooth shadow-lg flex items-center gap-2 whitespace-nowrap"
            >
              <span>{option.icon}</span>
              {option.label}
            </a>
          ))}
        </div>
      )}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-deep-green text-white p-4 rounded-full shadow-lg hover:bg-deep-green/90 transition-smooth flex items-center justify-center"
        aria-label="Toggle CTA menu"
      >
        <ChevronDown className={`w-6 h-6 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
      </button>
    </div>
  )
}
