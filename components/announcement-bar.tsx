"use client"

import { X } from "lucide-react"
import { useState } from "react"

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-gradient-to-r from-deep-green to-tea-green text-white py-3 px-4 flex items-center justify-between">
      <div className="flex-1 text-center">
        <p className="text-sm md:text-base font-medium">
          🎁 Ưu đãi đặc biệt cho Spa/Clinic | Webinar miễn phí hôm nay lúc 14:00
        </p>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="ml-4 p-1 hover:bg-white/20 rounded transition-smooth"
        aria-label="Close announcement"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
