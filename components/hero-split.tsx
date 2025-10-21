"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export function HeroSplit() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-ivory via-porcelain to-ivory">
      {/* Background grain effect */}
      <div className="absolute inset-0 opacity-5 mix-blend-multiply pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-ink leading-tight">
              Giải pháp phục hồi lâm sàn cho Spa & Clinic
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-sans">
              Tập trung hậu thủ thuật: Laser, Peel, Lăn kim…
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/for-spa"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-smooth"
            >
              Cho Spa/Clinic
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary text-primary font-medium rounded-lg hover:bg-primary/5 transition-smooth"
            >
              Xem sản phẩm
            </Link>
          </div>
        </motion.div>

        {/* Right Media */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-96 lg:h-full min-h-96"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-tea-green/20 to-gold/20 rounded-2xl overflow-hidden">
            <img
              src="/luxury-spa-skincare-products-clinical-aesthetic.jpg"
              alt="GENE WORLD Skincare Products"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
