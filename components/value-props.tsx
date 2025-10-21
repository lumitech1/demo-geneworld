"use client"

import { motion } from "framer-motion"
import { BookOpen, Users, Gift, Zap } from "lucide-react"

const valueProps = [
  {
    icon: BookOpen,
    title: "Đào tạo liệu trình",
    description: "Hỗ trợ đào tạo toàn diện cho nhân viên spa về cách sử dụng sản phẩm",
  },
  {
    icon: Users,
    title: "Hỗ trợ marketing",
    description: "Cung cấp tài liệu, hình ảnh, và chiến lược marketing cho spa",
  },
  {
    icon: Gift,
    title: "Chính sách đại lý",
    description: "Giá đại lý cạnh tranh và chính sách hỗ trợ dài hạn",
  },
  {
    icon: Zap,
    title: "Hậu mãi nhanh",
    description: "Hỗ trợ kỹ thuật và dịch vụ khách hàng nhanh chóng",
  },
]

export function ValueProps() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-ink mb-4">Giải pháp cho Spa/Clinic</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            GENE WORLD không chỉ cung cấp sản phẩm, mà còn là đối tác chiến lược cho spa và clinic
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueProps.map((prop, index) => {
            const Icon = prop.icon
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
                <h3 className="font-serif font-bold text-lg text-ink mb-2">{prop.title}</h3>
                <p className="text-sm text-muted-foreground">{prop.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
