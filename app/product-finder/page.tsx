import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductFinderWizard } from "@/components/product-finder-wizard"

export default function ProductFinderPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-deep-green/10 to-transparent">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-ink mb-4">Công cụ tư vấn sản phẩm</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Trả lời một vài câu hỏi để nhận gợi ý sản phẩm phù hợp nhất với nhu cầu của bạn.
            </p>
          </div>
        </section>

        {/* Wizard */}
        <section className="py-16 md:py-24 px-4">
          <div className="max-w-4xl mx-auto">
            <ProductFinderWizard />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
