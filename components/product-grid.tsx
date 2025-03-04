import Image from "next/image"
import { getProducts } from "@/lib/products"
import { formatCurrency } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Plus } from "lucide-react"

export default async function ProductGrid() {
  const products = await getProducts()

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {products.map((product) => (
        <div key={product.id} className="border rounded-lg overflow-hidden bg-white">
          <div className="relative aspect-square">
            <Image src={product.imageUrl || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
            <Button size="sm" variant="ghost" className="absolute top-2 right-2 h-8 w-8 rounded-full p-0">
              <Plus className="h-4 w-4" />
              <span className="sr-only">Add to cart</span>
            </Button>
          </div>
          <div className="p-3">
            <h3 className="font-medium text-sm truncate">{product.name}</h3>
            <div className="flex items-center justify-between mt-2">
              <span className="font-bold text-green-600">{formatCurrency(product.price)}</span>
              <Button size="sm" className="h-8 bg-green-600 hover:bg-green-700">
                <ShoppingCart className="h-4 w-4 mr-1" />
                Add
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

