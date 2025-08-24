"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigation = [
    { name: "Reports & Documents", href: "/reports" },
    { name: "Submit Complaint", href: "/complaint" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <header className="bg-patriot-white shadow-lg border-b-2 border-patriot-navy sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href="/" className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
            <img
              src="/images/logo.png"
              alt="Gloucester County Grand Jury Oversight Committee Logo"
              className="w-10 h-10 sm:w-14 sm:h-14 object-contain flex-shrink-0"
            />
            <div className="min-w-0">
              <h1 className="text-sm sm:text-xl font-heading font-bold text-patriot-navy hidden sm:block leading-tight">
                Gloucester County Virginia
              </h1>
              <h2 className="text-xs sm:text-lg font-heading font-semibold text-patriot-red hidden sm:block">
                Grand Jury Oversight Committee
              </h2>
              <h1 className="text-xs font-heading font-bold text-patriot-navy sm:hidden leading-tight">
                GC Grand Jury Oversight
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-4 lg:space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-body font-semibold transition-colors py-2 px-1 whitespace-nowrap ${
                  pathname === item.href
                    ? "text-patriot-red border-b-3 border-patriot-red"
                    : "text-patriot-navy hover:text-patriot-red"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-patriot-navy hover:bg-patriot-red hover:text-patriot-white p-2 min-h-[44px] min-w-[44px]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t-2 border-patriot-navy bg-patriot-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-4 py-3 text-base font-body font-medium transition-colors rounded-md min-h-[48px] flex items-center ${
                    pathname === item.href
                      ? "text-patriot-white bg-patriot-red"
                      : "text-patriot-navy hover:text-patriot-red hover:bg-patriot-gray-light"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
