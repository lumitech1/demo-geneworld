"use client"

import { motion } from "framer-motion"
import { Phone, Mail, MapPin } from "lucide-react"

const hotlines = [
  {
    icon: Phone,
    label: "Hotline",
    value: "0961 580 039",
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@geneworld.com",
  },
  {
    icon: MapPin,
    label: "Địa chỉ",
    value: "Hà Nội, Việt Nam",
  },
]

export function Hotlines() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-serif font-bold text-ink mb-12 text-center">Thông tin liên hệ</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hotlines.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-card rounded-xl border border-border text-center hover:border-accent transition-smooth"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground mb-2">{item.label}</p>
                <p className="font-serif font-bold text-lg text-ink">{item.value}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
