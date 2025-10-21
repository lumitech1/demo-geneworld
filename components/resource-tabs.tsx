"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { FileText, BookOpen, Briefcase, FileJson } from "lucide-react"

const tabs = [
  {
    id: "protocols",
    label: "Protocols",
    icon: FileText,
    items: [
      { title: "Protocol hậu Laser", date: "2025-01-15" },
      { title: "Protocol hậu Peel", date: "2025-01-10" },
      { title: "Protocol hậu Lăn kim", date: "2025-01-05" },
    ],
  },
  {
    id: "brochures",
    label: "Brochures",
    icon: BookOpen,
    items: [
      { title: "Brochure sản phẩm 2025", date: "2025-01-20" },
      { title: "Hướng dẫn sử dụng", date: "2025-01-15" },
      { title: "Bảng giá đại lý", date: "2025-01-10" },
    ],
  },
  {
    id: "cases",
    label: "Case Studies",
    icon: Briefcase,
    items: [
      { title: "Case: Phục hồi da sau laser", date: "2025-01-18" },
      { title: "Case: Kết quả sau 2 tuần", date: "2025-01-12" },
      { title: "Case: Đánh giá từ spa", date: "2025-01-08" },
    ],
  },
  {
    id: "blog",
    label: "Blog",
    icon: FileJson,
    items: [
      { title: "Bí quyết phục hồi da nhanh", date: "2025-01-19" },
      { title: "Xu hướng skincare 2025", date: "2025-01-14" },
      { title: "Chăm sóc da sau thủ thuật", date: "2025-01-09" },
    ],
  },
]

export function ResourceTabs() {
  const [activeTab, setActiveTab] = useState("protocols")

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-serif font-bold text-ink mb-12">Tài nguyên</h2>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-border">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 font-medium transition-smooth border-b-2 ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tabs
            .find((tab) => tab.id === activeTab)
            ?.items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="p-6 bg-card rounded-xl border border-border hover:border-accent transition-smooth cursor-pointer group"
              >
                <h3 className="font-serif font-bold text-lg text-ink group-hover:text-primary transition-smooth mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.date}</p>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  )
}
