"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Leaf, Search, Package, Truck, CheckCircle, Clock, Eye, Download } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// Mock orders data
const orders = [
  {
    id: "AGR-2024-001234",
    date: "2024-01-20",
    status: "processing",
    total: 70.47,
    items: 2,
    estimatedDelivery: "Jan 25-27",
    items_detail: [
      {
        id: 1,
        name: "Organic Tomato Seeds",
        quantity: 2,
        price: 25.99,
        image: "/placeholder-qbdy2.png",
      },
      {
        id: 2,
        name: "Wheat Seeds - Premium Quality",
        quantity: 1,
        price: 18.5,
        image: "/wheat-seeds-grain.png",
      },
    ],
  },
  {
    id: "AGR-2024-001233",
    date: "2024-01-15",
    status: "shipped",
    total: 189.99,
    items: 1,
    estimatedDelivery: "Jan 18-20",
    trackingNumber: "1Z999AA1234567890",
    items_detail: [
      {
        id: 1,
        name: "Drip Irrigation Kit",
        quantity: 1,
        price: 189.99,
        image: "/drip-irrigation.png",
      },
    ],
  },
  {
    id: "AGR-2024-001232",
    date: "2024-01-10",
    status: "delivered",
    total: 45.0,
    items: 1,
    deliveredDate: "Jan 13",
    items_detail: [
      {
        id: 1,
        name: "NPK Fertilizer 20-20-20",
        quantity: 1,
        price: 45.0,
        image: "/npk-fertilizer-bag.png",
      },
    ],
  },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "processing":
      return (
        <Badge className="bg-blue-100 text-blue-800 border-blue-200">
          <Clock className="h-3 w-3 mr-1" />
          Processing
        </Badge>
      )
    case "shipped":
      return (
        <Badge className="bg-orange-100 text-orange-800 border-orange-200">
          <Truck className="h-3 w-3 mr-1" />
          Shipped
        </Badge>
      )
    case "delivered":
      return (
        <Badge className="bg-green-100 text-green-800 border-green-200">
          <CheckCircle className="h-3 w-3 mr-1" />
          Delivered
        </Badge>
      )
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "processing":
      return <Package className="h-5 w-5 text-blue-600" />
    case "shipped":
      return <Truck className="h-5 w-5 text-orange-600" />
    case "delivered":
      return <CheckCircle className="h-5 w-5 text-green-600" />
    default:
      return <Package className="h-5 w-5 text-gray-600" />
  }
}

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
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
              <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                Products
              </Link>
              <Link href="/orders" className="text-primary font-medium">
                My Orders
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
          <h2 className="text-3xl font-serif font-bold text-foreground mb-2">My Orders</h2>
          <p className="text-muted-foreground">Track and manage your agricultural product orders</p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search orders by order number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Orders</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-2xl font-serif font-bold mb-2">No orders found</h3>
              <p className="text-muted-foreground mb-6">
                {searchQuery || statusFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "You haven't placed any orders yet"}
              </p>
              <Button asChild>
                <Link href="/products">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <Card key={order.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                      <CardDescription>Placed on {new Date(order.date).toLocaleDateString()}</CardDescription>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(order.status)}
                      <p className="text-lg font-bold text-primary mt-1">${order.total.toFixed(2)}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Order Items */}
                    <div>
                      <h4 className="font-medium mb-3">Items ({order.items})</h4>
                      <div className="space-y-2">
                        {order.items_detail.map((item) => (
                          <div key={item.id} className="flex gap-3">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              width={50}
                              height={50}
                              className="rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <p className="font-medium text-sm">{item.name}</p>
                              <div className="flex items-center justify-between text-sm text-muted-foreground">
                                <span>Qty: {item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Status & Actions */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        {getStatusIcon(order.status)}
                        <div>
                          <p className="font-medium">
                            {order.status === "processing" && "Order is being prepared"}
                            {order.status === "shipped" && "Order has been shipped"}
                            {order.status === "delivered" && "Order delivered successfully"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.status === "processing" && `Expected: ${order.estimatedDelivery}`}
                            {order.status === "shipped" && `Tracking: ${order.trackingNumber}`}
                            {order.status === "delivered" && `Delivered on ${order.deliveredDate}`}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                        {order.status === "shipped" && (
                          <Button variant="outline" size="sm">
                            <Truck className="h-4 w-4 mr-1" />
                            Track Package
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Invoice
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Order Summary Stats */}
        {filteredOrders.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-primary">{orders.length}</p>
                  <p className="text-sm text-muted-foreground">Total Orders</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">
                    {orders.filter((o) => o.status === "processing").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Processing</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-600">
                    {orders.filter((o) => o.status === "shipped").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Shipped</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">
                    {orders.filter((o) => o.status === "delivered").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Delivered</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
