"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const products = [
  {
    slug: "medigen",
    name: "Medigen",
    image: "/medigen-skincare-product.jpg",
  },
  {
    slug: "m-factor",
    name: "M-Factor",
    image: "/m-factor-skincare-serum.jpg",
  },
  {
    slug: "sensitive-sunscreen",
    name: "Sensitive Sunscreen",
    image: "/sensitive-sunscreen-spf.jpg",
  },
]

export function FeaturedStrip() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-ink">Dòng nổi bật</h2>
          <Link
            href="/products"
            className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-smooth"
          >
            Tất cả sản phẩm
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <Link href={`/products/${product.slug}`}>
                <div className="relative h-80 bg-card rounded-xl overflow-hidden mb-4 border border-border">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                </div>
                <h3 className="font-serif font-bold text-xl text-ink group-hover:text-primary transition-smooth">
                  {product.name}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
