import Link from "next/link"
import { Mail, Phone, Facebook, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-foreground rounded-full flex items-center justify-center">
                <span className="text-primary font-serif font-bold">G</span>
              </div>
              <span className="font-serif font-bold text-lg">GENE WORLD</span>
            </div>
            <p className="text-sm opacity-80">The Next Generation Cosmetics</p>
          </div>

          {/* About Section */}
          <div>
            <h4 className="font-serif font-bold mb-4">Về chúng tôi</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:opacity-80 transition-smooth">
                  Giới thiệu
                </Link>
              </li>
              <li>
                <Link href="/for-spa" className="hover:opacity-80 transition-smooth">
                  Đối tác Spa
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:opacity-80 transition-smooth">
                  Liên hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* Products Section */}
          <div>
            <h4 className="font-serif font-bold mb-4">Sản phẩm</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/collections/cosmetics" className="hover:opacity-80 transition-smooth">
                  Mỹ phẩm
                </Link>
              </li>
              <li>
                <Link href="/collections/devices" className="hover:opacity-80 transition-smooth">
                  Thiết bị
                </Link>
              </li>
              <li>
                <Link href="/collections/health" className="hover:opacity-80 transition-smooth">
                  Thực phẩm BVSK
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Section */}
          <div>
            <h4 className="font-serif font-bold mb-4">Tài nguyên</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/resources" className="hover:opacity-80 transition-smooth">
                  Protocol
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:opacity-80 transition-smooth">
                  Brochure
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:opacity-80 transition-smooth">
                  Case Studies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>0961 580 039</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contact@geneworld.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a href="#" className="hover:opacity-80 transition-smooth" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:opacity-80 transition-smooth" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:opacity-80 transition-smooth" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm opacity-80 pt-8 border-t border-primary-foreground/20">
          <p>© 2025 GENE WORLD. Mọi quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
