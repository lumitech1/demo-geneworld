"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Users } from "lucide-react"

const events = [
  {
    title: "Đào tạo sử dụng sản phẩm cơ bản",
    date: "2025-02-15",
    location: "Hà Nội",
    capacity: "20 người",
  },
  {
    title: "Workshop: Phục hồi da sau laser",
    date: "2025-02-22",
    location: "TP. Hồ Chí Minh",
    capacity: "15 người",
  },
  {
    title: "Seminar: Xu hướng skincare 2025",
    date: "2025-03-01",
    location: "Đà Nẵng",
    capacity: "25 người",
  },
  {
    title: "Training: Kỹ năng tư vấn khách hàng",
    date: "2025-03-08",
    location: "Hà Nội",
    capacity: "20 người",
  },
]

export function TrainingCalendar() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-serif font-bold text-ink mb-12">Lịch đào tạo</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 bg-card rounded-xl border border-border hover:border-accent transition-smooth"
            >
              <h3 className="font-serif font-bold text-lg text-ink mb-4">{event.title}</h3>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Calendar className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Users className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{event.capacity}</span>
                </div>
              </div>

              <button className="mt-4 w-full px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-smooth">
                Đăng ký
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
