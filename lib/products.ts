import { db } from "@/lib/db"

export async function getProducts(categoryId?: string) {
  try {
    // If we have a real database connection, use Prisma
    if (db) {
      const where = categoryId && categoryId !== "all" ? { categoryId } : {}

      return await db.product.findMany({
        where,
        include: {
          category: true,
        },
        orderBy: {
          name: "asc",
        },
      })
    }

    // Fallback to mock data if no DB connection
    return mockProducts
  } catch (error) {
    console.error("Failed to fetch products:", error)
    return mockProducts
  }
}

export async function getProductById(id: string) {
  try {
    if (db) {
      return await db.product.findUnique({
        where: { id },
        include: {
          category: true,
        },
      })
    }

    return mockProducts.find((product) => product.id === id)
  } catch (error) {
    console.error("Failed to fetch product:", error)
    return null
  }
}

// Mock data for development
const mockProducts = [
  {
    id: "1",
    name: "Cassava Flour",
    description: "Premium quality cassava flour",
    amount: "2kg",
    price: 5000,
    imageUrl: "/placeholder.svg?height=200&width=200",
    categoryId: "our-collections",
    stock: 25,
    category: { id: "our-collections", name: "Our Collections" },
  },
  {
    id: "2",
    name: "Palm Oil",
    description: "Pure red palm oil",
    amount: "1 Litre",
    price: 4500,
    imageUrl: "/placeholder.svg?height=200&width=200",
    categoryId: "oils-spices",
    stock: 30,
    category: { id: "oils-spices", name: "Oils & Spices" },
  },
  {
    id: "3",
    name: "Cassava Garri",
    description: "Fine white garri",
    amount: "5 ML",
    price: 3000,
    imageUrl: "/placeholder.svg?height=200&width=200",
    categoryId: "our-collections",
    stock: 40,
    category: { id: "our-collections", name: "Our Collections" },
  },
  {
    id: "4",
    name: "Palm Oil",
    description: "Pure red palm oil",
    amount: "3 L",
    price: 4500,
    imageUrl: "/placeholder.svg?height=200&width=200",
    categoryId: "oils-spices",
    stock: 15,
    category: { id: "oils-spices", name: "Oils & Spices" },
  },
  {
    id: "5",
    name: "Palm Oil",
    description: "Pure red palm oil",
    price: 4500,
    imageUrl: "/placeholder.svg?height=200&width=200",
    categoryId: "oils-spices",
    stock: 20,
    category: { id: "oils-spices", name: "Oils & Spices" },
  },
  {
    id: "6",
    name: "Cassava Flour",
    description: "Premium quality cassava flour",
    price: 5000,
    imageUrl: "/placeholder.svg?height=200&width=200",
    categoryId: "our-collections",
    stock: 25,
    category: { id: "our-collections", name: "Our Collections" },
  },
  {
    id: "7",
    name: "Cassava Garri",
    description: "Fine white garri",
    price: 3000,
    imageUrl: "/placeholder.svg?height=200&width=200",
    categoryId: "our-collections",
    stock: 40,
    category: { id: "our-collections", name: "Our Collections" },
  },
  {
    id: "8",
    name: "Palm Oil",
    description: "Pure red palm oil",
    price: 4500,
    imageUrl: "/placeholder.svg?height=200&width=200",
    categoryId: "oils-spices",
    stock: 15,
    category: { id: "oils-spices", name: "Oils & Spices" },
  },
];

