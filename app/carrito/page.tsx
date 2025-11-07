"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/products"

export default function CarritoPage() {
  const { items, updateQuantity, removeFromCart, total } = useCart()

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-white">Tu carrito está vacío</h1>
          <p className="text-white/60">Agrega productos para comenzar tu compra</p>
          <Link href="/catalogo">
            <Button className="bg-[#FFD700] text-black hover:bg-[#FFD700]/90 font-semibold">Ir al catálogo</Button>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">Carrito de compras</h1>

        <div className="space-y-4 mb-8">
          {items.map((item) => (
            <Card key={`${item.id}-${item.selectedSize}`} className="border-white/10 bg-[#1a1a1a] p-4">
              <div className="flex gap-4">
                {/* Product Image */}
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded border border-white/10">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>

                {/* Product Info */}
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{item.name}</h3>
                    {item.selectedSize && <p className="text-sm text-white/60">Talla: {item.selectedSize}</p>}
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-white/20 bg-transparent text-white hover:bg-white/10"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center text-white font-semibold">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-white/20 bg-transparent text-white hover:bg-white/10"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-4">
                      <p className="text-lg font-bold text-[#FFD700]">{formatPrice(item.price * item.quantity)}</p>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white/60 hover:text-red-500"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Summary */}
        <Card className="border-white/10 bg-[#1a1a1a] p-6 space-y-4">
          <div className="flex items-center justify-between text-white">
            <span>Subtotal</span>
            <span className="font-semibold">{formatPrice(total)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-4 text-white">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-2xl font-bold text-[#FFD700]">{formatPrice(total)}</span>
          </div>
          <Button className="w-full bg-[#FFD700] text-black hover:bg-[#FFD700]/90 font-semibold py-6 text-lg">
            Finalizar compra
          </Button>
        </Card>

        {/* Footer Links */}
        <div className="mt-8 flex justify-center gap-6 text-sm text-white/60">
          <Link href="#" className="hover:text-white transition-colors">
            Todos los derechos reservados
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Política de privacidad
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Términos de servicio
          </Link>
        </div>
      </div>
    </main>
  )
}
