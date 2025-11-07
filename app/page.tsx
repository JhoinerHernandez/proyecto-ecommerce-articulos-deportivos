import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-white md:text-6xl lg:text-7xl text-balance">
                NUEVA
                <br />
                COLECCIÓN
              </h1>
              <Link href="/catalogo">
                <Button className="bg-[#FFD700] text-black hover:bg-[#FFD700]/90 font-semibold px-8 py-6 text-lg rounded-full">
                  COMPRAR AHORA
                </Button>
              </Link>
            </div>
            <div className="relative h-[300px] md:h-[300px]">
              <Image src="/athletic-male-runner-in-action-wearing-sports-gear.png" alt="Atleta corriendo" fill className="object-contain scale-175" priority />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="mb-8 text-2xl font-bold text-white">COMPRAR POR CATEGORÍA</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Link href="/catalogo?category=running">
            <Card className="group relative aspect-square overflow-hidden border-white/10 bg-[#1a1a1a] hover:border-[#FFD700] transition-colors cursor-pointer">
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src="/running-shoes-on-dark-background.jpg"
                  alt="Running"
                  fill
                  className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
              </div>
              <div className="absolute inset-0 flex items-end justify-center p-4">
                <span className="text-lg font-bold text-white">RUNNING</span>
              </div>
            </Card>
          </Link>

          <Link href="/catalogo?category=training">
            <Card className="group relative aspect-square overflow-hidden border-white/10 bg-[#1a1a1a] hover:border-[#FFD700] transition-colors cursor-pointer">
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src="/athletic-training-equipment-on-dark-background.jpg"
                  alt="Training"
                  fill
                  className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
              </div>
              <div className="absolute inset-0 flex items-end justify-center p-4">
                <span className="text-lg font-bold text-white">TRAINING</span>
              </div>
            </Card>
          </Link>

          <Link href="/catalogo?category=zapatos">
            <Card className="group relative aspect-square overflow-hidden border-white/10 bg-[#1a1a1a] hover:border-[#FFD700] transition-colors cursor-pointer">
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src="/athletic-shoes-collection-on-dark-background.jpg"
                  alt="Zapatos"
                  fill
                  className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
              </div>
              <div className="absolute inset-0 flex items-end justify-center p-4">
                <span className="text-lg font-bold text-white">ZAPATOS</span>
              </div>
            </Card>
          </Link>

          <Link href="/catalogo?category=accesorios">
            <Card className="group relative aspect-square overflow-hidden border-white/10 bg-[#1a1a1a] hover:border-[#FFD700] transition-colors cursor-pointer">
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src="/sports-accessories-on-dark-background.jpg"
                  alt="Accesorios"
                  fill
                  className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
              </div>
              <div className="absolute inset-0 flex items-end justify-center p-4">
                <span className="text-lg font-bold text-white">ACCESORIOS</span>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="mb-8 text-2xl font-bold text-white">PRODUCTOS DESTACADOS</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link href="/producto/1">
            <Card className="group overflow-hidden border-white/10 bg-[#1a1a1a] hover:border-[#FFD700] transition-colors cursor-pointer">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/black-nike-running-shoes-on-dark-background.jpg"
                  alt="Zapatos Running"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white">ZAPATOS RUNNING</h3>
                <p className="text-[#FFD700] font-bold">$ 149.999</p>
              </div>
            </Card>
          </Link>

          <Link href="/producto/8">
            <Card className="group overflow-hidden border-white/10 bg-[#1a1a1a] hover:border-[#FFD700] transition-colors cursor-pointer">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/black-sports-jacket.jpg"
                  alt="Chaqueta Deportiva"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white">CHAQUETA DEPORTIVA</h3>
                <p className="text-[#FFD700] font-bold">$ 149.999</p>
              </div>
            </Card>
          </Link>

          <Link href="/producto/9">
            <Card className="group overflow-hidden border-white/10 bg-[#1a1a1a] hover:border-[#FFD700] transition-colors cursor-pointer">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/black-training-shirt.jpg"
                  alt="Camiseta Training"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white">CAMISETA TRAINING</h3>
                <p className="text-[#FFD700] font-bold">$ 59.999</p>
              </div>
            </Card>
          </Link>
        </div>
      </section>
    </main>
  )
}
