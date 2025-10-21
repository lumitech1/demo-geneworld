"use client"

import { useEffect, useState } from "react"

export function MarqueeText() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Marquee is always visible as per spec
    setIsVisible(true)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[rgba(247,244,239,0.7)] backdrop-blur-sm border-t border-[rgba(16,17,19,0.06)]">
      <div className="overflow-hidden py-3">
        <div className="flex animate-marquee whitespace-nowrap">
          {/* Original text */}
          <span className="text-sm font-sans text-[#777C84] px-4">Trang web demo phát triển bởi Nguyễn Hoàng Nam</span>
          {/* Duplicate for seamless loop */}
          <span className="text-sm font-sans text-[#777C84] px-4">Trang web demo phát triển bởi Nguyễn Hoàng Nam</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 20s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}
