"use client"

import { motion } from "framer-motion"

export function Mission() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-ink">Khoa học vì làn da</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            GENE WORLD được thành lập với sứ mệnh cung cấp các giải pháp phục hồi da chuẩn lâm sàn cho các spa và clinic
            chuyên nghiệp. Chúng tôi tin rằng sự kết hợp giữa khoa học, công nghệ, và thiên nhiên sẽ mang lại kết quả
            tốt nhất cho làn da.
          </p>
          <p className="text-lg text-muted-foreground">
            Mỗi sản phẩm của GENE WORLD đều được phát triển thông qua nghiên cứu lâm sàn chuyên sâu, kiểm nghiệm an
            toàn, và được tin tưởng bởi hàng ngàn spa trên toàn quốc.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
