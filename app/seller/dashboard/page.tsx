"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Leaf,
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Package,
  DollarSign,
  TrendingUp,
  Users,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// Mock seller products data
const sellerProducts = [
  {
    id: 1,
    name: "Organic Tomato Seeds",
    category: "Seeds",
    price: 25.99,
    stock: 150,
    sold: 45,
    status: "active",
    image: "/placeholder-qbdy2.png",
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    name: "Premium Wheat Seeds",
    category: "Seeds",
    price: 18.5,
    stock: 200,
    sold: 78,
    status: "active",
    image: "/wheat-seeds.png",
    createdAt: "2024-01-10",
  },
  {
    id: 3,
    name: "Organic Fertilizer Mix",
    category: "Fertilizers",
    price: 45.0,
    stock: 0,
    sold: 23,
    status: "out_of_stock",
    image: "/organic-fertilizer-mix.png",
    createdAt: "2024-01-05",
  },
  {
    id: 4,
    name: "Garden Tool Set",
    category: "Tools",
    price: 89.99,
    stock: 25,
    sold: 12,
    status: "active",
    image: "/garden-tools.png",
    createdAt: "2024-01-01",
  },
]

const stats = [
  {
    title: "Total Products",
    value: "24",
    change: "+2 this month",
    icon: Package,
    color: "text-blue-600",
  },
  {
    title: "Total Revenue",
    value: "$3,247",
    change: "+12% from last month",
    icon: DollarSign,
    color: "text-green-600",
  },
  {
    title: "Orders",
    value: "158",
    change: "+8% from last month",
    icon: TrendingUp,
    color: "text-purple-600",
  },
  {
    title: "Customers",
    value: "89",
    change: "+5 new this week",
    icon: Users,
    color: "text-orange-600",
  },
]

export default function SellerDashboard() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = sellerProducts.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>
      case "out_of_stock":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Out of Stock</Badge>
      case "draft":
        return <Badge className="bg-gray-100 text-gray-800 border-gray-200">Draft</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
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
                Browse Products
              </Link>
              <Link href="/seller/dashboard" className="text-primary font-medium">
                Dashboard
              </Link>
              <Link href="/seller/orders" className="text-muted-foreground hover:text-primary transition-colors">
                Orders
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <Button variant="outline" asChild>
                <Link href="/auth/login">Logout</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Seller Dashboard</h2>
            <p className="text-muted-foreground">Manage your products and track your sales performance</p>
          </div>
          <Button asChild>
            <Link href="/seller/products/new">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="products" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Your Products</CardTitle>
                    <CardDescription>Manage your product listings and inventory</CardDescription>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Button asChild>
                      <Link href="/seller/products/new">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Product
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredProducts.map((product) => (
                    <div key={product.id} className="flex items-center gap-4 p-4 border border-border rounded-lg">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={80}
                        height={80}
                        className="rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{product.category}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-lg font-bold text-primary">${product.price}</span>
                          <span className="text-sm text-muted-foreground">
                            Stock: {product.stock} | Sold: {product.sold}
                          </span>
                          {getStatusBadge(product.status)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/products/${product.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/seller/products/${product.id}/edit`}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Track and manage your customer orders</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Order management functionality coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Sales Analytics</CardTitle>
                <CardDescription>View your sales performance and insights</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Analytics dashboard coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
                <CardDescription>Manage your seller account preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Settings panel coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
