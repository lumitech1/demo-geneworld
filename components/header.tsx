"use client"

import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { Menu, X, Globe, Search, ChevronDown } from "lucide-react"
import { usePathname } from "next/navigation"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [locale, setLocale] = useState("vi")
  const [isScrolled, setIsScrolled] = useState(false)
  const [hideOnScroll, setHideOnScroll] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const scrollRef = useRef(0)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY
      const isScrollingDown = currentScroll > scrollRef.current
      scrollRef.current = currentScroll

      setIsScrolled(currentScroll > 10)
      setHideOnScroll(isScrollingDown && currentScroll > 100)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setOpenDropdown(null)
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null)
        setIsOpen(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const primaryNav = [
    { label_vi: "Trang chủ", label_en: "Home", href: "/" },
    {
      label_vi: "Sản phẩm",
      label_en: "Products",
      href: "/products",
      children: [
        { label_vi: "Mỹ phẩm", label_en: "Cosmetics", href: "/collections/cosmetics" },
        { label_vi: "Thiết bị", label_en: "Devices", href: "/collections/devices" },
        { label_vi: "Thực phẩm BVSK", label_en: "Health Supplements", href: "/collections/health" },
      ],
    },
    { label_vi: "Cho Spa/Clinic", label_en: "For Spa", href: "/for-spa" },
    { label_vi: "Tài nguyên", label_en: "Resources", href: "/resources" },
    { label_vi: "Về chúng tôi", label_en: "About", href: "/about" },
    { label_vi: "Liên hệ", label_en: "Contact", href: "/contact" },
  ]

  const getLabel = (item: any) => (locale === "vi" ? item.label_vi : item.label_en)
  const isActive = (href: string) => pathname === href

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to main content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          hideOnScroll ? "-translate-y-full" : "translate-y-0"
        } ${isScrolled ? "shadow-lg" : "shadow-sm"}`}
        style={{
          backgroundColor: isScrolled ? "rgba(247,244,239,0.9)" : "rgba(247,244,239,0.0)",
          backdropFilter: "blur(10px)",
          borderBottom: isScrolled ? "1px solid rgba(16,17,19,0.06)" : "none",
        }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 group" aria-label="GENE WORLD Home">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <span className="text-primary-foreground font-serif font-bold text-lg">G</span>
            </div>
            <span className="font-serif font-bold text-lg text-primary hidden sm:inline group-hover:text-accent transition-colors">
              GENE WORLD
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {primaryNav.map((item) => (
              <div key={item.href} className="relative group">
                <button
                  onClick={() => setOpenDropdown(openDropdown === item.href ? null : item.href)}
                  onMouseEnter={() => item.children && setOpenDropdown(item.href)}
                  onMouseLeave={() => item.children && setOpenDropdown(null)}
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                    isActive(item.href) ? "text-primary" : "text-foreground hover:text-primary hover:bg-hover"
                  }`}
                  style={{
                    color: isActive(item.href) ? "#0f3c33" : "inherit",
                  }}
                >
                  {getLabel(item)}
                  {item.children && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openDropdown === item.href ? "rotate-180" : ""
                      }`}
                    />
                  )}
                  {isActive(item.href) && (
                    <div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full"
                      style={{
                        animation: "slideIn 220ms cubic-bezier(0.22,1,0.36,1) forwards",
                      }}
                    />
                  )}
                </button>

                {/* Dropdown Menu */}
                {item.children && openDropdown === item.href && (
                  <div
                    className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-xl p-4 min-w-max border border-border"
                    style={{
                      animation: "fadeIn 200ms ease-out forwards",
                    }}
                    onMouseEnter={() => setOpenDropdown(item.href)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="grid grid-cols-1 gap-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-muted hover:text-primary transition-all duration-200"
                        >
                          {getLabel(child)}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Utility Items */}
          <div className="flex items-center gap-2 lg:gap-3">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg hover:bg-hover transition-colors duration-200 text-foreground hover:text-primary"
              aria-label="Search products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Locale Switcher */}
            <button
              onClick={() => setLocale(locale === "vi" ? "en" : "vi")}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-hover hover:text-primary transition-all duration-200"
              aria-label="Toggle language"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline">{locale.toUpperCase()}</span>
            </button>

            {/* CTA Button */}
            <Link
              href="/book-demo"
              className="hidden sm:inline-flex px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 hover:shadow-lg"
            >
              {locale === "vi" ? "Đặt demo" : "Book Demo"}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 hover:bg-hover rounded-lg transition-colors duration-200"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Search Bar */}
        {searchOpen && (
          <div className="border-t border-border px-4 sm:px-6 lg:px-8 py-3">
            <input
              type="search"
              placeholder={locale === "vi" ? "Tìm sản phẩm…" : "Search products…"}
              className="w-full px-4 py-2 rounded-lg border border-border bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              autoFocus
            />
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="fixed inset-0 top-16 z-40 lg:hidden" onClick={() => setIsOpen(false)}>
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div
            className="absolute right-0 top-0 bottom-0 w-[92vw] bg-white shadow-xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Drawer Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="font-serif font-bold text-lg text-primary">GENE WORLD</span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Navigation Items */}
            <div className="p-4 space-y-1">
              {primaryNav.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive(item.href) ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {getLabel(item)}
                  </Link>
                  {/* Mobile Dropdown */}
                  {item.children && (
                    <div className="pl-4 space-y-1 mt-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-primary hover:bg-muted transition-all duration-200"
                          onClick={() => setIsOpen(false)}
                        >
                          {getLabel(child)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Drawer Footer */}
            <div className="border-t border-border p-4 space-y-3">
              <Link
                href="/book-demo"
                className="block w-full px-4 py-3 rounded-lg text-sm font-medium bg-primary text-primary-foreground text-center hover:bg-primary/90 transition-all duration-200"
                onClick={() => setIsOpen(false)}
              >
                {locale === "vi" ? "Đặt demo" : "Book Demo"}
              </Link>
              <button
                onClick={() => {
                  setLocale(locale === "vi" ? "en" : "vi")
                  setIsOpen(false)
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-all duration-200"
              >
                <Globe className="w-4 h-4" />
                <span>{locale === "vi" ? "English" : "Tiếng Việt"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideIn {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  )
}
