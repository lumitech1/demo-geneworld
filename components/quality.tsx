"use client"

import { motion } from "framer-motion"
import { Award } from "lucide-react"

const certifications = [
  {
    name: "GMP-ASEAN",
    description: "Tiêu chuẩn sản xuất tốt cho dược phẩm",
  },
  {
    name: "ISO 13485",
    description: "Tiêu chuẩn quản lý chất lượng thiết bị y tế",
  },
  {
    name: "Dermatologically Tested",
    description: "Được kiểm nghiệm bởi các chuyên gia da liễu",
  },
]

export function Quality() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-serif font-bold text-ink mb-12 text-center">Chứng chỉ & Tiêu chuẩn</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 bg-card rounded-xl border border-border text-center hover:border-accent transition-smooth"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif font-bold text-xl text-ink mb-2">{cert.name}</h3>
              <p className="text-muted-foreground">{cert.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
