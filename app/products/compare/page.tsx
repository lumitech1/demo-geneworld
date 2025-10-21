"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CompareTable } from "@/components/compare-table"
import { useState } from "react"

export default function ComparePage() {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(["medigen", "m-factor"])

  const handleRemove = (slug: string) => {
    setSelectedSlugs(selectedSlugs.filter((s) => s !== slug))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-deep-green/10 to-transparent">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-ink mb-4">So sánh sản phẩm</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              So sánh các sản phẩm để tìm giải pháp phù hợp nhất cho nhu cầu của bạn.
            </p>
          </div>
        </section>

        {/* Compare Table */}
        <section className="py-16 md:py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <CompareTable onRemove={handleRemove} />

            <div className="mt-12 text-center">
              <a
                href="/products"
                className="inline-block bg-deep-green text-white px-8 py-3 rounded-lg font-medium hover:bg-deep-green/90 transition-smooth"
              >
                Xem tất cả sản phẩm
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
