"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Heart, ShoppingCart, Trash2, Star, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// Mock wishlist data
const wishlistItems = [
  {
    id: 1,
    productId: 1,
    name: "Organic Tomato Seeds",
    price: 25.99,
    originalPrice: 29.99,
    rating: 4.8,
    reviews: 124,
    seller: "Green Valley Farm",
    location: "California, USA",
    image: "/placeholder-qbdy2.png",
    inStock: true,
    tags: ["Organic", "High Yield"],
    addedDate: "2024-01-15",
  },
  {
    id: 2,
    productId: 4,
    name: "Organic Compost - 50lb Bag",
    price: 32.99,
    rating: 4.7,
    reviews: 156,
    seller: "EcoGrow Organics",
    location: "Oregon, USA",
    image: "/placeholder-xowfd.png",
    inStock: true,
    tags: ["Organic", "Soil Health"],
    addedDate: "2024-01-12",
  },
  {
    id: 3,
    productId: 6,
    name: "Corn Seeds - Hybrid Variety",
    price: 42.0,
    rating: 4.8,
    reviews: 178,
    seller: "Prairie Seeds Inc.",
    location: "Nebraska, USA",
    image: "/placeholder-mkpic.png",
    inStock: false,
    tags: ["Hybrid", "High Yield"],
    addedDate: "2024-01-08",
  },
]

export default function WishlistPage() {
  const [items, setItems] = useState(wishlistItems)

  const removeFromWishlist = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const addToCart = (productId: number) => {
    // TODO: Implement add to cart functionality
    console.log("Adding to cart:", productId)
  }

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
              <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                Products
              </Link>
              <Link href="/wishlist" className="text-primary font-medium">
                Wishlist ({items.length})
              </Link>
              <Link href="/cart" className="text-muted-foreground hover:text-primary transition-colors">
                Cart
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <Button variant="outline" asChild>
                <Link href="/auth/login">Login</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-2">My Wishlist</h2>
          <p className="text-muted-foreground">Save your favorite agricultural products for later</p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-serif font-bold mb-2">Your wishlist is empty</h3>
            <p className="text-muted-foreground mb-6">Start adding products you love to keep track of them</p>
            <Button asChild>
              <Link href="/products">Browse Products</Link>
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <Card key={item.id} className="group hover:shadow-lg transition-all duration-300 border-border">
                <div className="relative overflow-hidden rounded-t-lg">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    width={200}
                    height={200}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {item.originalPrice && (
                    <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground">Sale</Badge>
                  )}
                  {!item.inStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Badge variant="secondary">Out of Stock</Badge>
                    </div>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white text-red-500 hover:text-red-600"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg font-serif line-clamp-2">{item.name}</CardTitle>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{item.rating}</span>
                      <span>({item.reviews})</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                    <MapPin className="h-4 w-4" />
                    <span>{item.seller}</span>
                    <span>•</span>
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-primary">${item.price}</span>
                      {item.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">${item.originalPrice}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent" asChild>
                      <Link href={`/products/${item.productId}`}>View Details</Link>
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1"
                      disabled={!item.inStock}
                      onClick={() => addToCart(item.productId)}
                    >
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Add to Cart
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Added on {new Date(item.addedDate).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <div className="mt-8 text-center">
            <Button size="lg" asChild>
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
