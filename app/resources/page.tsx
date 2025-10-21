import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ResourceTabs } from "@/components/resource-tabs"

export default function ResourcesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-12 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-ink mb-4">Tài nguyên</h1>
            <p className="text-lg text-muted-foreground">Tài liệu, hướng dẫn, và case studies cho spa và clinic</p>
          </div>
        </section>

        <ResourceTabs />
      </main>
      <Footer />
    </div>
  )
}
