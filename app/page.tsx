import Image from "next/image"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import ProductGrid from "@/components/product-grid"
import CategoryTabs from "@/components/category-tabs"
import { Button } from "@/components/ui/button"

export default async function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="Oja Logo" width={40} height={40} className="rounded-full" />
              <span className="text-xl font-bold">Oja</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-sm font-medium">
                Home
              </Link>
              <Link href="/about" className="text-sm font-medium text-muted-foreground">
                About Us
              </Link>
              <Link href="/contact" className="text-sm font-medium text-muted-foreground">
                Contact Us
              </Link>
              <Link href="/categories" className="text-sm font-medium text-muted-foreground">
                Categories
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative">
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white">
                0
              </span>
            </Link>
            <Button className="hidden md:flex">Sign In / Register</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#8BC34A]/20">
          <div className="container mx-auto grid md:grid-cols-2 gap-6 px-4 py-12">
            <div className="flex flex-col justify-center space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                Taste of Home,
                <br />
                Anywhere in the World
              </h1>
              <p className="text-muted-foreground">
                Shop Authentic African Food Products Delivered Straight to Your Door
              </p>
              <div>
                <Button className="bg-orange-500 hover:bg-orange-600">Shop Now</Button>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/hero-image.png"
                alt="African food products"
                width={500}
                height={300}
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </section>

        {/* Shop by Category */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
            <CategoryTabs />
            <ProductGrid />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-blue-500 p-2 rounded-full">
                <ShoppingCart className="h-6 w-6" />
              </div>
              <span className="text-lg font-medium">How Does it Work?</span>
            </div>
            <div className="flex items-center gap-4">
              {/* Footer icons */}
              <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center">
                <span className="sr-only">Support</span>
              </div>
              <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center">
                <span className="sr-only">Chat</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

