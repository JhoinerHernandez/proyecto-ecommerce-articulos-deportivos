"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { products, formatPrice } from "@/lib/products"

export default function CatalogoPage() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 299999])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]))
  }

  const filteredProducts = products.filter((product) => {
    const matchesBrand = selectedBrands.length === 0 || (product.brand && selectedBrands.includes(product.brand))
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory

    return matchesBrand && matchesPrice && matchesCategory
  })

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
          <h1 className="text-3xl font-bold text-white">Catálogo</h1>
          <div className="flex gap-4 text-sm text-white/60">
            <button
              onClick={() => setSelectedCategory("all")}
              className={selectedCategory === "all" ? "text-[#FFD700]" : "hover:text-white"}
            >
              Todo
            </button>
            <button
              onClick={() => setSelectedCategory("zapatos")}
              className={selectedCategory === "zapatos" ? "text-[#FFD700]" : "hover:text-white"}
            >
              Zapatos
            </button>
            <button
              onClick={() => setSelectedCategory("ropa")}
              className={selectedCategory === "ropa" ? "text-[#FFD700]" : "hover:text-white"}
            >
              Ropa
            </button>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-[250px_1fr]">
          {/* Filters Sidebar */}
          <aside className="space-y-6">
            <Card className="border-white/10 bg-[#1a1a1a] p-6">
              <h2 className="mb-4 text-lg font-semibold text-white">Filtros</h2>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="mb-3 text-sm font-medium text-white">Categoría</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="all"
                      checked={selectedCategory === "all"}
                      onCheckedChange={() => setSelectedCategory("all")}
                    />
                    <Label htmlFor="all" className="text-sm text-white/80 cursor-pointer">
                      Todo
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="zapatos"
                      checked={selectedCategory === "zapatos"}
                      onCheckedChange={() => setSelectedCategory("zapatos")}
                    />
                    <Label htmlFor="zapatos" className="text-sm text-white/80 cursor-pointer">
                      Zapatos
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="ropa"
                      checked={selectedCategory === "ropa"}
                      onCheckedChange={() => setSelectedCategory("ropa")}
                    />
                    <Label htmlFor="ropa" className="text-sm text-white/80 cursor-pointer">
                      Ropa
                    </Label>
                  </div>
                </div>
              </div>

              {/* Brand Filter */}
              <div className="mb-6">
                <h3 className="mb-3 text-sm font-medium text-white">Marcas</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="nike"
                      checked={selectedBrands.includes("Nike")}
                      onCheckedChange={() => toggleBrand("Nike")}
                    />
                    <Label htmlFor="nike" className="text-sm text-white/80 cursor-pointer">
                      Nike
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="adidas"
                      checked={selectedBrands.includes("Adidas")}
                      onCheckedChange={() => toggleBrand("Adidas")}
                    />
                    <Label htmlFor="adidas" className="text-sm text-white/80 cursor-pointer">
                      Adidas
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="puma"
                      checked={selectedBrands.includes("Puma")}
                      onCheckedChange={() => toggleBrand("Puma")}
                    />
                    <Label htmlFor="puma" className="text-sm text-white/80 cursor-pointer">
                      Puma
                    </Label>
                  </div>
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="mb-3 text-sm font-medium text-white">Precio</h3>
                <div className="space-y-4">
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={299999}
                    step={10000}
                    className="w-full"
                  />
                  <div className="flex items-center justify-between text-sm text-white/60">
                    <span>{formatPrice(priceRange[0])}</span>
                    <span>{formatPrice(priceRange[1])}</span>
                  </div>
                </div>
              </div>
            </Card>
          </aside>

          {/* Products Grid */}
          <div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <Link key={product.id} href={`/producto/${product.id}`}>
                  <Card className="group relative overflow-hidden border-white/10 bg-[#1a1a1a] hover:border-[#FFD700] transition-colors cursor-pointer">
                    {product.discount && (
                      <div className="absolute right-4 top-4 z-10 rounded-full bg-[#FFD700] px-3 py-1 text-sm font-bold text-black">
                        -{product.discount}%
                      </div>
                    )}
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={product.image || "/zapatos-nike-gris.png"}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-white text-sm mb-1">{product.name}</h3>
                      <div className="flex items-center gap-2">
                        {product.originalPrice && (
                          <span className="text-sm text-white/40 line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                        <p className="text-[#FFD700] font-bold">{formatPrice(product.price)}</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <p className="text-white/60 text-lg">No se encontraron productos</p>
                <p className="text-white/40 text-sm mt-2">Intenta ajustar los filtros para ver más resultados</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
