import Image from "next/image"
import Link from "next/link"
import { products } from "@/lib/products"
import { formatPrice } from "@/lib/products"

export default function OfertasPage() {
  // Filter products that have discounts
  const offerProducts = products.filter((product) => product.discount)

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="mb-8 text-4xl font-bold">Ofertas</h1>

        {offerProducts.length === 0 ? (
          <p className="text-white/60">No hay ofertas disponibles en este momento.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {offerProducts.map((product) => (
              <Link
                key={product.id}
                href={`/producto/${product.id}`}
                className="group relative overflow-hidden rounded-lg border border-white/10 bg-[#1a1a1a] p-4 transition-all hover:border-[#FFD700]"
              >
                {/* Discount Badge */}
                {product.discount && (
                  <div className="absolute right-4 top-4 z-10 rounded-full bg-[#FFD700] px-3 py-1 text-sm font-bold text-black">
                    -{product.discount}%
                  </div>
                )}

                <div className="mb-4 aspect-square overflow-hidden rounded-lg bg-[#0a0a0a]">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={300}
                    height={300}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>

                <h3 className="mb-2 text-sm font-semibold">{product.name}</h3>

                <div className="flex items-center gap-2">
                  {product.originalPrice && (
                    <span className="text-sm text-white/40 line-through">{formatPrice(product.originalPrice)}</span>
                  )}
                  <span className="text-lg font-bold text-[#FFD700]">{formatPrice(product.price)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
