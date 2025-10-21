"use client"

import type React from "react"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

interface BeforeAfterItem {
  id: string
  before: string
  after: string
  title: string
  description: string
}

interface BeforeAfterCarouselProps {
  items?: BeforeAfterItem[]
}

export function BeforeAfterCarousel({ items = [] }: BeforeAfterCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(50)

  const mockItems: BeforeAfterItem[] =
    items.length > 0
      ? items
      : [
          {
            id: "1",
            before: "/before-skin-treatment.jpg",
            after: "/after-skin-treatment.jpg",
            title: "Phục hồi sau Laser",
            description: "Kết quả sau 2 tuần sử dụng liệu trình phục hồi",
          },
          {
            id: "2",
            before: "/before-peel-treatment.jpg",
            after: "/after-peel-treatment.jpg",
            title: "Phục hồi sau Peel",
            description: "Làn da mịn màng và sáng khỏe",
          },
        ]

  const current = mockItems[currentIndex]

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = (x / rect.width) * 100
    setSliderPosition(Math.max(0, Math.min(100, percentage)))
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? mockItems.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === mockItems.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="py-16 md:py-24 px-4 bg-porcelain">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-4 text-ink">Trước & Sau</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Kết quả có thể khác nhau tùy cơ địa và quy trình. Hình ảnh minh hoạ.
        </p>

        <div className="flex flex-col lg:flex-row gap-8 items-center">
          {/* Before/After Slider */}
          <div className="flex-1 w-full">
            <div
              className="relative w-full aspect-square rounded-2xl overflow-hidden cursor-col-resize bg-muted"
              onMouseMove={handleMouseMove}
            >
              {/* After Image */}
              <Image src={current.after || "/placeholder.svg"} alt="After" fill className="object-cover" />

              {/* Before Image */}
              <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPosition}%` }}>
                <Image src={current.before || "/placeholder.svg"} alt="Before" fill className="object-cover" />
              </div>

              {/* Slider Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-gold cursor-col-resize"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-ink p-2 rounded-full shadow-lg">
                  <ChevronLeft className="w-4 h-4 inline" />
                  <ChevronRight className="w-4 h-4 inline" />
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
                Trước
              </div>
              <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
                Sau
              </div>
            </div>
          </div>

          {/* Info & Navigation */}
          <div className="flex-1">
            <h3 className="text-3xl font-serif font-bold mb-2 text-ink">{current.title}</h3>
            <p className="text-muted-foreground mb-6">{current.description}</p>

            {/* Carousel Navigation */}
            <div className="flex gap-4">
              <button
                onClick={goToPrevious}
                className="p-3 rounded-full border border-border hover:bg-muted transition-smooth"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goToNext}
                className="p-3 rounded-full border border-border hover:bg-muted transition-smooth"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Indicators */}
            <div className="flex gap-2 mt-6">
              {mockItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-smooth ${
                    index === currentIndex ? "bg-gold w-8" : "bg-border w-2"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
