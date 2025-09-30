"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Leaf, Search, Filter, Star, MapPin, ShoppingCart } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// Mock product data
const products = [
  {
    id: 1,
    name: "Organic Tomato Seeds",
    category: "Seeds",
    price: 25.99,
    originalPrice: 29.99,
    rating: 4.8,
    reviews: 124,
    seller: "Green Valley Farm",
    location: "California, USA",
    image: "/placeholder-qbdy2.png",
    inStock: true,
    description: "Premium organic tomato seeds for high-yield harvest",
    tags: ["Organic", "High Yield", "Disease Resistant"],
  },
  {
    id: 2,
    name: "NPK Fertilizer 20-20-20",
    category: "Fertilizers",
    price: 45.0,
    rating: 4.6,
    reviews: 89,
    seller: "AgriChem Solutions",
    location: "Texas, USA",
    image: "/npk-fertilizer-bag.png",
    inStock: true,
    description: "Balanced NPK fertilizer for all crop types",
    tags: ["Balanced", "All Purpose", "Water Soluble"],
  },
  {
    id: 3,
    name: "Wheat Seeds - Premium Quality",
    category: "Seeds",
    price: 18.5,
    rating: 4.9,
    reviews: 203,
    seller: "Midwest Grains Co.",
    location: "Iowa, USA",
    image: "/wheat-seeds-grain.png",
    inStock: true,
    description: "High-quality wheat seeds with excellent germination rate",
    tags: ["Premium", "High Germination", "Winter Hardy"],
  },
  {
    id: 4,
    name: "Organic Compost - 50lb Bag",
    category: "Soil & Compost",
    price: 32.99,
    rating: 4.7,
    reviews: 156,
    seller: "EcoGrow Organics",
    location: "Oregon, USA",
    image: "/placeholder-xowfd.png",
    inStock: true,
    description: "Rich organic compost to improve soil health",
    tags: ["Organic", "Soil Health", "Nutrient Rich"],
  },
  {
    id: 5,
    name: "Drip Irrigation Kit",
    category: "Equipment",
    price: 189.99,
    originalPrice: 219.99,
    rating: 4.5,
    reviews: 67,
    seller: "IrriTech Systems",
    location: "Arizona, USA",
    image: "/drip-irrigation.png",
    inStock: true,
    description: "Complete drip irrigation system for efficient watering",
    tags: ["Water Efficient", "Easy Install", "Complete Kit"],
  },
  {
    id: 6,
    name: "Corn Seeds - Hybrid Variety",
    category: "Seeds",
    price: 42.0,
    rating: 4.8,
    reviews: 178,
    seller: "Prairie Seeds Inc.",
    location: "Nebraska, USA",
    image: "/placeholder-mkpic.png",
    inStock: false,
    description: "High-yield hybrid corn seeds for commercial farming",
    tags: ["Hybrid", "High Yield", "Commercial Grade"],
  },
]

const categories = ["All", "Seeds", "Fertilizers", "Equipment", "Soil & Compost", "Pesticides", "Tools"]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("featured")

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-serif font-bold text-foreground">KrishiSaarthi</h1>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/products" className="text-primary font-medium">
                Products
              </Link>
              <Link href="/fertilizer-ai" className="text-muted-foreground hover:text-primary transition-colors">
                AI Recommendations
              </Link>
              <Link href="/community" className="text-muted-foreground hover:text-primary transition-colors">
                Community
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <Button variant="outline" asChild>
                <Link href="/auth/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/seller/dashboard">Sell Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Agricultural Products</h2>
          <p className="text-muted-foreground">
            Discover quality seeds, fertilizers, equipment, and more from trusted sellers
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 border-border">
              <div className="relative overflow-hidden rounded-t-lg">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={200}
                  height={200}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.originalPrice && (
                  <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground">Sale</Badge>
                )}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Badge variant="secondary">Out of Stock</Badge>
                  </div>
                )}
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg font-serif line-clamp-2">{product.name}</CardTitle>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{product.rating}</span>
                    <span>({product.reviews})</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="line-clamp-2 mb-3">{product.description}</CardDescription>
                <div className="flex flex-wrap gap-1 mb-3">
                  {product.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                  <MapPin className="h-4 w-4" />
                  <span>{product.seller}</span>
                  <span>•</span>
                  <span>{product.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/products/${product.id}`}>View</Link>
                    </Button>
                    <Button size="sm" disabled={!product.inStock}>
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
            <Button
              variant="outline"
              className="mt-4 bg-transparent"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("All")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
