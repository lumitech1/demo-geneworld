"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"

export function PartnerCTA() {
  const [formData, setFormData] = useState({
    spaName: "",
    contactName: "",
    phone: "",
    email: "",
    city: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ spaName: "", contactName: "", phone: "", email: "", city: "" })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Trở thành đối tác</h2>
            <p className="text-lg opacity-90">Hãy liên hệ với chúng tôi để tìm hiểu thêm về chương trình đối tác</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="spaName"
                placeholder="Tên spa/clinic"
                value={formData.spaName}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-lg bg-primary-foreground text-primary placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <input
                type="text"
                name="contactName"
                placeholder="Tên liên hệ"
                value={formData.contactName}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-lg bg-primary-foreground text-primary placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="tel"
                name="phone"
                placeholder="Số điện thoại"
                value={formData.phone}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-lg bg-primary-foreground text-primary placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="px-4 py-3 rounded-lg bg-primary-foreground text-primary placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <input
              type="text"
              name="city"
              placeholder="Thành phố"
              value={formData.city}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-primary-foreground text-primary placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />

            <button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-smooth"
            >
              {submitted ? "Đã gửi!" : "Gửi yêu cầu"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
