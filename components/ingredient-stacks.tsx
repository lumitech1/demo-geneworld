"use client"

import { motion } from "framer-motion"
import { Beaker } from "lucide-react"

const ingredients = [
  {
    name: "Hyaluronic Acid",
    role: "Cấp ẩm sâu",
    evidence: "Clinical",
  },
  {
    name: "Niacinamide",
    role: "Tăng cường hàng rào da",
    evidence: "In-vitro",
  },
  {
    name: "Panthenol",
    role: "Làm dịu và phục hồi",
    evidence: "Clinical",
  },
  {
    name: "Centella Asiatica",
    role: "Giảm viêm",
    evidence: "In-vivo",
  },
  {
    name: "Vitamin E",
    role: "Chống oxy hóa",
    evidence: "Clinical",
  },
  {
    name: "Allantoin",
    role: "Bảo vệ da",
    evidence: "In-vitro",
  },
]

export function IngredientStacks() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-serif font-bold text-ink mb-12">Thành phần chính</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ingredients.map((ingredient, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 bg-card rounded-xl border border-border hover:border-accent transition-smooth"
            >
              <div className="flex items-start gap-3 mb-3">
                <Beaker className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif font-bold text-lg text-ink">{ingredient.name}</h3>
                  <p className="text-sm text-muted-foreground">{ingredient.role}</p>
                </div>
              </div>
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                {ingredient.evidence}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
