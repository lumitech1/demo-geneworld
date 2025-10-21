"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"

interface Product {
  slug: string
  name: string
  image: string
  summary: string
  price?: string
}

const products: Product[] = [
  {
    slug: "medigen",
    name: "Medigen",
    image: "/medigen-skincare-product.jpg",
    summary: "Serum phục hồi da chuyên sâu với công nghệ thẩm thấu tiên tiến",
  },
  {
    slug: "micro-mask-peel",
    name: "Micro Mask Peel",
    image: "/micro-mask-peel-product.jpg",
    summary: "Mặt nạ tẩy da chết nhẹ nhàng cho da nhạy cảm",
  },
  {
    slug: "m-factor",
    name: "M-Factor",
    image: "/m-factor-skincare-serum.jpg",
    summary: "Dòng sản phẩm chứa các yếu tố phục hồi tự nhiên",
  },
  {
    slug: "m-factor-intensive",
    name: "M-Factor Intensive",
    image: "/m-factor-intensive-product.jpg",
    summary: "Phiên bản tập trung cao của M-Factor cho phục hồi nhanh",
  },
  {
    slug: "sensitive-sunscreen",
    name: "Sensitive Sunscreen",
    image: "/sensitive-sunscreen-spf.jpg",
    summary: "Kem chống nắng an toàn cho da nhạy cảm sau thủ thuật",
  },
  {
    slug: "sw-factor-massage-oil",
    name: "SW-Factor Massage Oil",
    image: "/sw-factor-massage-oil-product.jpg",
    summary: "Dầu massage chuyên dụng cho mặt và cơ thể",
  },
  {
    slug: "bio-sun-care",
    name: "Bio Sun Care",
    image: "/bio-sun-care-product.jpg",
    summary: "Sản phẩm chăm sóc da dưới nắng từ thành phần tự nhiên",
  },
  {
    slug: "crgf",
    name: "CRGF",
    image: "/crgf-product.jpg",
    summary: "Công thức chứa các yếu tố tăng trưởng tế bào",
  },
  {
    slug: "g-clean",
    name: "G-Clean",
    image: "/g-clean-cleanser-product.jpg",
    summary: "Sữa rửa mặt làm sạch nhẹ nhàng",
  },
  {
    slug: "2-clean",
    name: "2 Clean",
    image: "/2-clean-product.jpg",
    summary: "Sản phẩm làm sạch hai bước toàn diện",
  },
  {
    slug: "bio-multi-cleansing",
    name: "Bio Multi Cleansing",
    image: "/bio-multi-cleansing-product.jpg",
    summary: "Sữa rửa mặt đa tác dụng từ thành phần sinh học",
  },
]

export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product, index) => (
        <motion.div
          key={product.slug}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
          viewport={{ once: true }}
          className="group"
        >
          <Link href={`/products/${product.slug}`}>
            <div className="relative h-64 bg-card rounded-xl overflow-hidden border border-border mb-4 hover:border-accent transition-smooth">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />

              <button className="absolute bottom-3 right-3 p-2 bg-primary text-primary-foreground rounded-lg opacity-0 group-hover:opacity-100 transition-smooth transform translate-y-2 group-hover:translate-y-0">
                <ShoppingCart className="w-5 h-5" />
              </button>
            </div>

            <h3 className="font-serif font-bold text-lg text-ink group-hover:text-primary transition-smooth mb-2">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{product.summary}</p>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
