import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Mission } from "@/components/mission"
import { Timeline } from "@/components/timeline"
import { Quality } from "@/components/quality"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-12 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-ink mb-4">Về chúng tôi</h1>
            <p className="text-lg text-muted-foreground">
              Tìm hiểu về GENE WORLD và hành trình phát triển của chúng tôi
            </p>
          </div>
        </section>

        <Mission />
        <Timeline />
        <Quality />
      </main>
      <Footer />
    </div>
  )
}
