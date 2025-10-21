import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ValueProps } from "@/components/value-props"
import { PartnerCTA } from "@/components/partner-cta"
import { TrainingCalendar } from "@/components/training-calendar"

export default function ForSpaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-12 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-ink mb-4">Giải pháp cho Spa & Clinic</h1>
            <p className="text-lg text-muted-foreground">Trở thành đối tác chiến lược của GENE WORLD</p>
          </div>
        </section>

        <ValueProps />
        <PartnerCTA />
        <TrainingCalendar />
      </main>
      <Footer />
    </div>
  )
}
