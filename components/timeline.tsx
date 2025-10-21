"use client"

import { motion } from "framer-motion"

const milestones = [
  {
    year: "2015",
    title: "Thành lập công ty",
    description: "GENE WORLD được thành lập với mục tiêu cung cấp sản phẩm skincare chất lượng cao",
  },
  {
    year: "2017",
    title: "Mở rộng dòng sản phẩm",
    description: "Phát triển dòng sản phẩm chuyên sâu cho phục hồi da sau thủ thuật",
  },
  {
    year: "2019",
    title: "Chứng chỉ quốc tế",
    description: "Đạt được chứng chỉ GMP-ASEAN và ISO 13485",
  },
  {
    year: "2021",
    title: "Mở rộng thị trường",
    description: "Mở rộng kinh doanh sang các nước Đông Nam Á",
  },
  {
    year: "2023",
    title: "Đổi mới công nghệ",
    description: "Đầu tư vào công nghệ sản xuất tiên tiến",
  },
  {
    year: "2025",
    title: "Tầm nhìn mới",
    description: "Tiếp tục phát triển và mở rộng dòng sản phẩm mới",
  },
]

export function Timeline() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-serif font-bold text-ink mb-16 text-center">Hành trình phát triển</h2>

        <div className="space-y-8">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`flex gap-8 items-start ${index % 2 === 1 ? "flex-row-reverse" : ""}`}
            >
              <div className="flex-1">
                <div className="p-6 bg-card rounded-xl border border-border">
                  <p className="text-primary font-serif font-bold text-2xl mb-2">{milestone.year}</p>
                  <h3 className="font-serif font-bold text-xl text-ink mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
              <div className="flex-shrink-0 w-4 h-4 bg-primary rounded-full mt-6" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
