"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: 1,
    title: "Làm sạch",
    description: "Rửa mặt sạch với nước ấm và sữa rửa mặt nhẹ nhàng",
  },
  {
    number: 2,
    title: "Lau khô",
    description: "Lau khô da bằng khăn mềm, không chà xát",
  },
  {
    number: 3,
    title: "Thoa sản phẩm",
    description: "Lấy một lượng vừa đủ, thoa đều lên mặt và cổ",
  },
  {
    number: 4,
    title: "Massage nhẹ",
    description: "Massage nhẹ nhàng trong 1-2 phút để hấp thụ",
  },
]

const warnings = [
  "Tránh tiếp xúc với mắt. Nếu vào mắt, rửa sạch bằng nước",
  "Không sử dụng nếu da bị tổn thương hoặc chảy máu",
  "Nếu gây kích ứng, ngừng sử dụng và tư vấn bác sĩ",
  "Bảo quản ở nơi mát, tránh ánh nắng trực tiếp",
]

export function HowToUse() {
  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Steps */}
          <div>
            <h2 className="text-4xl font-serif font-bold text-ink mb-8">Cách sử dụng</h2>
            <div className="space-y-6">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-serif font-bold">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-ink mb-1">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Warnings */}
          <div>
            <h2 className="text-4xl font-serif font-bold text-ink mb-8">Lưu ý quan trọng</h2>
            <div className="space-y-4">
              {warnings.map((warning, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-4 bg-card rounded-lg border-l-4 border-accent"
                >
                  <p className="text-foreground">{warning}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
