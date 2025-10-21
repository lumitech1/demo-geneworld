"use client"

import { MessageCircle, X } from "lucide-react"
import { useState } from "react"

export function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false)

  const channels = [
    { name: "Zalo", icon: "💬", url: "https://zalo.me/example" },
    { name: "Messenger", icon: "👥", url: "https://m.me/example" },
    { name: "Email", icon: "✉️", url: "mailto:contact@example.com" },
  ]

  return (
    <div className="fixed right-6 bottom-6 z-40">
      {isOpen && (
        <div className="absolute bottom-20 right-0 bg-white dark:bg-card rounded-2xl shadow-2xl p-4 w-64 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif font-bold text-ink">Liên hệ với chúng tôi</h3>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-muted rounded transition-smooth">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {channels.map((channel) => (
              <a
                key={channel.name}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-smooth"
              >
                <span className="text-xl">{channel.icon}</span>
                <span className="font-medium text-sm">{channel.name}</span>
              </a>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-deep-green text-white p-4 rounded-full shadow-lg hover:bg-deep-green/90 transition-smooth flex items-center justify-center"
        aria-label="Open chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  )
}
