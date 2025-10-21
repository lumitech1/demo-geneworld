import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductHero } from "@/components/product-hero"
import { KeyBenefits } from "@/components/key-benefits"
import { IngredientStacks } from "@/components/ingredient-stacks"
import { HowToUse } from "@/components/how-to-use"
import { FAQ } from "@/components/faq"

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ProductHero name="Medigen" image="/medigen-skincare-product.jpg" badges={["Spa/Clinic", "Derm-tested"]} />
        <KeyBenefits />
        <IngredientStacks />
        <HowToUse />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
