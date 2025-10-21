"use client"

import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"

const benefits = [
  "Phục hồi da nhanh chóng sau thủ thuật",
  "Giảm đỏ và kích ứng",
  "Tăng cường độ ẩm tự nhiên",
  "Bảo vệ hàng rào da",
  "Công thức an toàn, không gây kích ứng",
  "Kết quả lâm sàng được chứng minh",
]

export function KeyBenefits() {
  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-serif font-bold text-ink mb-12">Lợi ích chính</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-4 items-start"
            >
              <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <p className="text-lg text-foreground">{benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
