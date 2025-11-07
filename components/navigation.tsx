"use client"

import Link from "next/link"
import { Menu, Search, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useCart } from "@/lib/cart-context"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { items } = useCart()
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="border-b border-white/10 bg-[#1a1a1a]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center bg-[#FFD700] text-black font-bold text-sm">L</div>
          <span className="text-white font-semibold">LukFit Store</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-white hover:text-[#FFD700] transition-colors">
            Inicio
          </Link>
          <Link href="/catalogo" className="text-white hover:text-[#FFD700] transition-colors">
            Catálogo
          </Link>
          <Link href="/ofertas" className="text-white hover:text-[#FFD700] transition-colors">
            Ofertas
          </Link>
        </div>

        {/* Right side icons */}
        <div className="flex items-center gap-4">
          <Link href="/catalogo" className="text-white hover:text-[#FFD700] transition-colors">
            <Search className="h-5 w-5" />
          </Link>
          <Link href="/carrito" className="relative text-white hover:text-[#FFD700] transition-colors">
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#FFD700] text-xs font-bold text-black">
                {itemCount}
              </span>
            )}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:text-[#FFD700] md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#1a1a1a]">
          <div className="flex flex-col gap-4 px-4 py-4">
            <Link
              href="/"
              className="text-white hover:text-[#FFD700] transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </Link>
            <Link
              href="/catalogo"
              className="text-white hover:text-[#FFD700] transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Catálogo
            </Link>
            <Link
              href="/ofertas"
              className="text-white hover:text-[#FFD700] transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Ofertas
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
