"use client"

import { MapPin, Phone } from "lucide-react"

interface Partner {
  id: string
  name: string
  city: string
  address: string
  phone: string
  lat: number
  lng: number
}

interface PartnerMapProps {
  partners?: Partner[]
}

export function PartnerMap({ partners = [] }: PartnerMapProps) {
  const mockPartners: Partner[] = [
    {
      id: "1",
      name: "Spa Luxury Hà Nội",
      city: "Hà Nội",
      address: "123 Đường Lê Lợi, Hoàn Kiếm",
      phone: "024-1234-5678",
      lat: 21.0285,
      lng: 105.8542,
    },
    {
      id: "2",
      name: "Clinic Beauty TP.HCM",
      city: "TP. Hồ Chí Minh",
      address: "456 Nguyễn Huệ, Quận 1",
      phone: "028-9876-5432",
      lat: 10.7769,
      lng: 106.7009,
    },
    {
      id: "3",
      name: "Spa Wellness Đà Nẵng",
      city: "Đà Nẵng",
      address: "789 Bạch Đằng, Hải Châu",
      phone: "0236-1234-5678",
      lat: 16.0544,
      lng: 108.2022,
    },
  ]

  const displayPartners = partners.length > 0 ? partners : mockPartners

  return (
    <div className="w-full">
      <div className="grid md:grid-cols-3 gap-6">
        {displayPartners.map((partner) => (
          <div key={partner.id} className="border border-border rounded-xl p-6 hover:shadow-lg transition-smooth">
            <h3 className="text-lg font-serif font-bold text-ink mb-2">{partner.name}</h3>
            <p className="text-sm text-gold font-medium mb-4">{partner.city}</p>

            <div className="space-y-3">
              <div className="flex gap-3 text-sm">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <p className="text-muted-foreground">{partner.address}</p>
              </div>
              <div className="flex gap-3 text-sm">
                <Phone className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <a href={`tel:${partner.phone}`} className="text-ink hover:text-gold transition-smooth">
                  {partner.phone}
                </a>
              </div>
            </div>

            <button className="w-full mt-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-smooth">
              Xem chi tiết
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
