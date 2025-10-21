"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    slug: "cosmetics",
    name: "Mỹ phẩm",
    description: "Dòng mỹ phẩm chuyên sâu cho phục hồi da sau thủ thuật",
    image: "/cosmetics-collection.jpg",
  },
  {
    slug: "health",
    name: "Thực phẩm bảo vệ sức khỏe",
    description: "Bổ sung dinh dưỡng hỗ trợ quá trình phục hồi",
    image: "/health-supplements-collection.jpg",
  },
  {
    slug: "devices",
    name: "Thiết bị y tế",
    description: "Công nghệ tiên tiến cho spa và clinic",
    image: "/medical-devices-collection.jpg",
  },
  {
    slug: "custom-manufacture",
    name: "Sản xuất theo yêu cầu",
    description: "Giải pháp tùy chỉnh cho nhu cầu riêng",
    image: "/custom-manufacture-collection.jpg",
  },
]

export function CollectionsGrid() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-ink mb-4">Danh mục sản phẩm</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Khám phá các dòng sản phẩm chuyên biệt của GENE WORLD
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={`/collections/${collection.slug}`}>
                <div className="group relative h-80 rounded-xl overflow-hidden border border-border hover:border-accent transition-smooth cursor-pointer">
                  <img
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                    <h3 className="text-3xl font-serif font-bold mb-2 group-hover:text-accent transition-smooth">
                      {collection.name}
                    </h3>
                    <p className="text-sm opacity-90 mb-4">{collection.description}</p>
                    <div className="flex items-center gap-2 text-accent font-medium group-hover:gap-3 transition-smooth">
                      Xem danh mục
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
