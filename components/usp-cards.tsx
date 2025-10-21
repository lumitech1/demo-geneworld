"use client"

import { motion } from "framer-motion"
import { Stethoscope, Sparkles, ShieldCheck, Handshake } from "lucide-react"

const uspItems = [
  {
    icon: Stethoscope,
    title: "Lâm sàng",
    description: "Tài liệu & quy trình chuẩn hoá.",
  },
  {
    icon: Sparkles,
    title: "Hiệu quả",
    description: "Công nghệ thẩm thấu chuyên sâu.",
  },
  {
    icon: ShieldCheck,
    title: "An toàn",
    description: "Quy chuẩn kiểm nghiệm.",
  },
  {
    icon: Handshake,
    title: "Đồng hành Spa",
    description: "Đào tạo & hỗ trợ marketing.",
  },
]

export function USPCards() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {uspItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-card rounded-xl border border-border hover:border-accent transition-smooth group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2 text-ink">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
