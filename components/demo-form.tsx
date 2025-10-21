"use client"

import type React from "react"

import { useState } from "react"
import { Phone, Mail } from "lucide-react"

export function DemoForm() {
  const [formData, setFormData] = useState({
    spa_name: "",
    contact_name: "",
    phone: "",
    email: "",
    city: "",
    note: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const response = await fetch("/api/book-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (response.ok) {
        alert("Đặt lịch thành công! Chúng tôi sẽ liên hệ với bạn sớm.")
        setFormData({ spa_name: "", contact_name: "", phone: "", email: "", city: "", note: "" })
      }
    } catch (error) {
      console.error("Error:", error)
      alert("Có lỗi xảy ra. Vui lòng thử lại.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-ink mb-2">Tên Spa/Clinic</label>
          <input
            type="text"
            name="spa_name"
            value={formData.spa_name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-gold"
            placeholder="Nhập tên cơ sở"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-2">Tên liên hệ</label>
          <input
            type="text"
            name="contact_name"
            value={formData.contact_name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-gold"
            placeholder="Tên của bạn"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-ink mb-2">Số điện thoại</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-gold"
            placeholder="0961580039"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-gold"
            placeholder="email@example.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-ink mb-2">Thành phố</label>
        <select
          name="city"
          value={formData.city}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-gold"
        >
          <option value="">Chọn thành phố</option>
          <option value="hanoi">Hà Nội</option>
          <option value="hcm">TP. Hồ Chí Minh</option>
          <option value="danang">Đà Nẵng</option>
          <option value="other">Khác</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-ink mb-2">Ghi chú thêm</label>
        <textarea
          name="note"
          value={formData.note}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-gold resize-none"
          placeholder="Chia sẻ nhu cầu hoặc câu hỏi của bạn..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-deep-green text-white py-3 rounded-lg font-medium hover:bg-deep-green/90 disabled:opacity-50 transition-smooth"
      >
        {isSubmitting ? "Đang gửi..." : "Đặt lịch demo"}
      </button>

      {/* Contact Info */}
      <div className="mt-8 pt-8 border-t border-border">
        <p className="text-sm text-muted-foreground mb-4">Hoặc liên hệ trực tiếp:</p>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-gold" />
            <a href="tel:0961580039" className="text-ink hover:text-gold transition-smooth">
              0961580039
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-gold" />
            <a href="mailto:contact@example.com" className="text-ink hover:text-gold transition-smooth">
              contact@example.com
            </a>
          </div>
        </div>
      </div>
    </form>
  )
}
