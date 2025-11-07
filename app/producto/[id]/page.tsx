"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { products, formatPrice } from "@/lib/products"
import { useCart } from "@/lib/cart-context"

export default function ProductoPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState<number | null>(null)

  const product = products.find((p) => p.id === resolvedParams.id)

  if (!product) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Producto no encontrado</h1>
          <Button onClick={() => router.push("/catalogo")} className="bg-[#FFD700] text-black hover:bg-[#FFD700]/90">
            Volver al catálogo
          </Button>
        </div>
      </main>
    )
  }

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      alert("Por favor selecciona una talla")
      return
    }
    addToCart(product, selectedSize || undefined)
    router.push("/carrito")
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Product Image */}
          <Card className="overflow-hidden border-white/10 bg-[#1a1a1a] p-8">
            <div className="relative aspect-square">
              <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-contain" />
            </div>
          </Card>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{product.name}</h1>
              <p className="text-3xl font-bold text-[#FFD700]">{formatPrice(product.price)}</p>
            </div>

            {product.description && <p className="text-white/80 leading-relaxed">{product.description}</p>}

            {/* Size Selection */}
            {product.sizes && (
              <div>
                <h2 className="text-lg font-semibold text-white mb-3">Talla</h2>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`flex h-12 w-12 items-center justify-center rounded border-2 font-semibold transition-colors ${
                        selectedSize === size
                          ? "border-[#FFD700] bg-[#FFD700] text-black"
                          : "border-white/20 text-white hover:border-[#FFD700]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              className="w-full bg-[#FFD700] text-black hover:bg-[#FFD700]/90 font-semibold py-6 text-lg"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Agregar a Carrito
            </Button>

            {/* Product Details */}
            {product.features && (
              <Card className="border-white/10 bg-[#1a1a1a] p-6">
                <h2 className="text-xl font-bold text-white mb-4">Detalles del Producto</h2>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-white/80">
                      <span className="text-[#FFD700] mt-1">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
