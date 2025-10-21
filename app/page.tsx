import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnnouncementBar } from "@/components/announcement-bar"
import { CTARibbon } from "@/components/cta-ribbon"
import { ChatBubble } from "@/components/chat-bubble"
import { HeroSplit } from "@/components/hero-split"
import { USPCards } from "@/components/usp-cards"
import { FeaturedStrip } from "@/components/featured-strip"
import { BeforeAfterCarousel } from "@/components/before-after-carousel"
import { ResourcesTeaser } from "@/components/resources-teaser"
import { Newsletter } from "@/components/newsletter"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <HeroSplit />
        <USPCards />
        <FeaturedStrip />
        <BeforeAfterCarousel />
        <ResourcesTeaser />
        <Newsletter />
      </main>
      <Footer />
      <CTARibbon />
      <ChatBubble />
    </div>
  )
}
