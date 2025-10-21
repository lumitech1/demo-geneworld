"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { FileText, BookOpen, Briefcase } from "lucide-react"

const resources = [
  {
    icon: FileText,
    title: "Protocol hậu thủ thuật",
    href: "/resources",
  },
  {
    icon: BookOpen,
    title: "Brochure trưng bày",
    href: "/resources",
  },
  {
    icon: Briefcase,
    title: "Case studies",
    href: "/resources",
  },
]

export function ResourcesTeaser() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-ink mb-12">Tài liệu cho Spa</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resources.map((resource, index) => {
            const Icon = resource.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={resource.href}>
                  <div className="p-8 bg-card rounded-xl border border-border hover:border-accent hover:shadow-lg transition-smooth group">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif font-bold text-lg text-ink group-hover:text-primary transition-smooth">
                      {resource.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
