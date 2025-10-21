import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Calendar, MapPin, Users } from "lucide-react"

interface Event {
  id: string
  title: string
  date: string
  time: string
  location: string
  description: string
  attendees: number
  registerUrl: string
}

const mockEvents: Event[] = [
  {
    id: "1",
    title: "Webinar: Phục hồi sau Laser",
    date: "2024-11-15",
    time: "14:00 - 15:30",
    location: "Online",
    description: "Tìm hiểu quy trình phục hồi tối ưu sau thủ thuật laser với các chuyên gia.",
    attendees: 45,
    registerUrl: "#",
  },
  {
    id: "2",
    title: "Workshop: Lăn kim & Aftercare",
    date: "2024-11-20",
    time: "10:00 - 12:00",
    location: "Hà Nội",
    description: "Đào tạo thực hành về kỹ thuật lăn kim và chăm sóc sau thủ thuật.",
    attendees: 30,
    registerUrl: "#",
  },
  {
    id: "3",
    title: "Sự kiện ra mắt sản phẩm mới",
    date: "2024-11-25",
    time: "18:00 - 20:00",
    location: "TP. Hồ Chí Minh",
    description: "Trải nghiệm sản phẩm mới và gặp gỡ các chuyên gia trong ngành.",
    attendees: 60,
    registerUrl: "#",
  },
]

export default function EventsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-deep-green/10 to-transparent">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-ink mb-4">Sự kiện & Webinar</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Tham gia các sự kiện đào tạo, webinar và workshop để nâng cao kỹ năng chuyên môn.
            </p>
          </div>
        </section>

        {/* Events List */}
        <section className="py-16 md:py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid gap-6">
              {mockEvents.map((event) => (
                <div
                  key={event.id}
                  className="border border-border rounded-2xl p-6 md:p-8 hover:shadow-lg transition-smooth"
                >
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Event Info */}
                    <div className="md:col-span-2">
                      <h3 className="text-2xl font-serif font-bold text-ink mb-4">{event.title}</h3>
                      <p className="text-muted-foreground mb-6">{event.description}</p>

                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <Calendar className="w-5 h-5 text-gold" />
                          <span>
                            {new Date(event.date).toLocaleDateString("vi-VN")} • {event.time}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <MapPin className="w-5 h-5 text-gold" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <Users className="w-5 h-5 text-gold" />
                          <span>{event.attendees} người đã đăng ký</span>
                        </div>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex flex-col justify-center">
                      <a
                        href={event.registerUrl}
                        className="bg-deep-green text-white px-6 py-3 rounded-lg font-medium hover:bg-deep-green/90 transition-smooth text-center"
                      >
                        Đăng ký ngay
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
