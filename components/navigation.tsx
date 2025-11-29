"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-stone-900/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-2xl font-bold text-amber-700">
            Discover Iraq
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#cities" className="text-amber-900/70 hover:text-amber-700 transition-colors">
              Historic Cities
            </Link>
            <Link href="#culture" className="text-amber-900/70 hover:text-amber-700 transition-colors">
              Culture & Heritage
            </Link>
            <Link href="#timeline" className="text-amber-900/70 hover:text-amber-700 transition-colors">
              Timeline
            </Link>
            <Link href="#contact" className="text-amber-900/70 hover:text-amber-700 transition-colors">
              Learn More
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Button asChild className="hidden sm:inline-flex bg-amber-700 hover:bg-amber-800 text-white">
              <Link href="#cities">Explore Cities</Link>
            </Button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-amber-700 p-2 hover:bg-amber-700/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm md:hidden" onClick={closeMobileMenu} />
      )}

      <div
        className={`fixed top-20 right-0 bottom-0 w-64 bg-stone-50 shadow-xl transform transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col p-6 gap-6">
          <Link
            href="#cities"
            className="text-amber-900 hover:text-amber-700 transition-colors text-lg"
            onClick={closeMobileMenu}
          >
            Historic Cities
          </Link>
          <Link
            href="#culture"
            className="text-amber-900 hover:text-amber-700 transition-colors text-lg"
            onClick={closeMobileMenu}
          >
            Culture & Heritage
          </Link>
          <Link
            href="#timeline"
            className="text-amber-900 hover:text-amber-700 transition-colors text-lg"
            onClick={closeMobileMenu}
          >
            Timeline
          </Link>
          <Link
            href="#contact"
            className="text-amber-900 hover:text-amber-700 transition-colors text-lg"
            onClick={closeMobileMenu}
          >
            Learn More
          </Link>

          <div className="border-t border-amber-200 pt-6">
            <Button asChild className="w-full bg-amber-700 hover:bg-amber-800 text-white">
              <Link href="#cities" onClick={closeMobileMenu}>
                Explore Cities
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
