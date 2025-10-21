import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductFilters } from "@/components/product-filters"
import { ProductGrid } from "@/components/product-grid"

export default function CollectionDetailPage({ params }: { params: { slug: string } }) {
  const collectionNames: Record<string, string> = {
    cosmetics: "Mỹ phẩm",
    health: "Thực phẩm bảo vệ sức khỏe",
    devices: "Thiết bị y tế",
    "custom-manufacture": "Sản xuất theo yêu cầu",
  }

  const collectionName = collectionNames[params.slug] || "Danh mục"

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-12 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-ink mb-4">{collectionName}</h1>
            <p className="text-lg text-muted-foreground">Khám phá toàn bộ sản phẩm trong danh mục này</p>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <ProductFilters />
                </div>
              </div>

              <div className="lg:col-span-3">
                <ProductGrid />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
