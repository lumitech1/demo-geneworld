"use client"

import { motion } from "framer-motion"
import { ShoppingCart, Heart } from "lucide-react"
import { useState } from "react"

interface ProductHeroProps {
  name: string
  image: string
  badges?: string[]
}

export function ProductHero({ name, image, badges = [] }: ProductHeroProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <section className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Product Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="relative h-96 lg:h-[500px] bg-muted rounded-xl overflow-hidden border border-border">
              <img src={image || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-20 bg-muted rounded-lg border border-border cursor-pointer hover:border-accent transition-smooth"
                />
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Badges */}
            {badges.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <span key={badge} className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    {badge}
                  </span>
                ))}
              </div>
            )}

            <div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-ink mb-2">{name}</h1>
              <p className="text-muted-foreground">Sản phẩm chuyên sâu cho phục hồi da</p>
            </div>

            {/* Price & Rating */}
            <div className="flex items-center gap-4 pb-6 border-b border-border">
              <div className="text-3xl font-bold text-primary">Liên hệ</div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-accent">
                    ★
                  </span>
                ))}
                <span className="text-sm text-muted-foreground ml-2">(24 đánh giá)</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <div>
                <h3 className="font-serif font-bold text-lg mb-2">Mô tả sản phẩm</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sản phẩm này được phát triển dựa trên nghiên cứu lâm sàng chuyên sâu, phù hợp cho các spa và clinic
                  chuyên nghiệp. Công thức đặc biệt giúp phục hồi da nhanh chóng sau các thủ thuật như laser, peel, lăn
                  kim.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-smooth">
                <ShoppingCart className="w-5 h-5" />
                Liên hệ phân phối
              </button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition-smooth"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Info */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-sm text-muted-foreground">Dung tích</p>
                <p className="font-medium">50ml / 100ml</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Loại da</p>
                <p className="font-medium">Tất cả loại da</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
