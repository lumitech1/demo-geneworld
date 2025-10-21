import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DemoForm } from "@/components/demo-form"

export default function BookDemoPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-deep-green/10 to-transparent">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-ink mb-4">Đặt lịch Demo</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Trải nghiệm trực tiếp các sản phẩm GENE WORLD và nhận tư vấn từ chuyên gia.
            </p>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-16 md:py-24 px-4">
          <div className="max-w-2xl mx-auto">
            <DemoForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
