export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  discount?: number
  image: string
  category: "zapatos" | "ropa" | "accesorios"
  brand?: "Nike" | "Adidas" | "Puma"
  description?: string
  sizes?: number[]
  features?: string[]
}

export const products: Product[] = [
  {
    id: "1",
    name: "ZAPATOS RUNNING",
    originalPrice: 149999,
    price: 104999,
    discount: 30,
    image: "/zapatos-nike-blanco.png",
    category: "zapatos",
    brand: "Nike",
    description:
      "Experimenta una comodidad y rendimiento excepcionales con estos zapatillas para correr, que cuentan con una malla transpirable, amortiguación reactiva y una suela de goma duradera.",
    sizes: [7, 8, 9, 10, 11],
    features: [
      "Parte superior de malla transpirable para ventilación",
      "Amortiguación reactiva en la entresuela",
      "Suela de goma duradera para mejor tracción",
      "Disponible en múltiples tallas",
    ],
  },
  {
    id: "2",
    name: "ZAPATOS RUNNING",
    price: 199999,
    image: "/zapatos-azul-nike.jpg",
    category: "zapatos",
    brand: "Nike",
  },
  {
    id: "3",
    name: "CAMISETA DEPORTIVA",
    originalPrice: 99999,
    price: 47999,
    discount: 20,
    image: "/camisa deportiva.jpg",
    category: "ropa",
    brand: "Nike",
  },
  {
    id: "4",
    name: "SHORTS",
    price: 99999,
    image: "/short deportiva.jpg",
    category: "ropa",
    brand: "Adidas",
  },
  {
    id: "5",
    name: "RELOJ INTELIGENTE",
    originalPrice: 299999,
    price: 254999,
    discount: 15,
    image: "/reloj inteligente.png",
    category: "accesorios",
    brand: "Nike",
  },
  {
    id: "6",
    name: "TOP DEPORTIVO",
    price: 99999,
    image: "/top deportivo.png",
    category: "ropa",
    brand: "Puma",
  },
  {
    id: "7",
    name: "LEGGINGS",
    originalPrice: 99999,
    price: 59999,
    discount: 25,
    image: "/leggins deportivo.png",
    category: "ropa",
    brand: "Adidas",
  },
  {
    id: "8",
    name: "CHAQUETA DEPORTIVA",
    price: 149999,
    image: "/buzo deportiva.png",
    category: "ropa",
    brand: "Nike",
  },
  {
    id: "9",
    name: "CAMISETA TRAINING",
    price: 59999,
    image: "/camisa running.png",
    category: "ropa",
    brand: "Puma",
  },
]

export function formatPrice(price: number): string {
  return `$ ${price.toLocaleString("es-CO")}`
}
