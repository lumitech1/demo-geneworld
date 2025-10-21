"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    q: "Sản phẩm này có phù hợp với da nhạy cảm không?",
    a: "Có, sản phẩm được phát triển đặc biệt cho da nhạy cảm sau thủ thuật. Công thức không chứa các chất kích ứng mạnh.",
  },
  {
    q: "Bao lâu thì thấy kết quả?",
    a: "Hầu hết người dùng thấy cải thiện trong vòng 3-5 ngày. Kết quả tối ưu thường đạt được sau 2-3 tuần sử dụng liên tục.",
  },
  {
    q: "Có thể sử dụng cùng với các sản phẩm khác không?",
    a: "Có, sản phẩm tương thích với hầu hết các sản phẩm chăm sóc da khác. Tuy nhiên, nên tư vấn với chuyên gia trước.",
  },
  {
    q: "Thời hạn sử dụng là bao lâu?",
    a: "Sản phẩm có thời hạn 24 tháng từ ngày sản xuất. Sau khi mở, nên sử dụng trong vòng 6 tháng.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-16 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-serif font-bold text-ink mb-12 text-center">Câu hỏi thường gặp</h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="border border-border rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted transition-smooth"
              >
                <span className="font-serif font-bold text-lg text-ink text-left">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-border bg-muted"
                  >
                    <p className="px-6 py-4 text-muted-foreground">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
