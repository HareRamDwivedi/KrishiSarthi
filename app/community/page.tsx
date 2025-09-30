"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Leaf,
  Search,
  Plus,
  MessageCircle,
  Users,
  BookOpen,
  TrendingUp,
  Clock,
  ThumbsUp,
  Eye,
  Star,
  Award,
} from "lucide-react"
import Link from "next/link"

// Mock community data
const forumCategories = [
  {
    id: 1,
    name: "Crop Diseases & Pests",
    description: "Identify and treat plant diseases and pest problems",
    posts: 234,
    lastActivity: "2 hours ago",
    color: "bg-red-100 text-red-800 border-red-200",
    icon: "🦠",
  },
  {
    id: 2,
    name: "Soil & Fertilizers",
    description: "Soil health, fertilizer recommendations, and nutrient management",
    posts: 189,
    lastActivity: "4 hours ago",
    color: "bg-brown-100 text-brown-800 border-brown-200",
    icon: "🌱",
  },
  {
    id: 3,
    name: "Equipment & Tools",
    description: "Farm machinery, tools, and equipment discussions",
    posts: 156,
    lastActivity: "6 hours ago",
    color: "bg-blue-100 text-blue-800 border-blue-200",
    icon: "🚜",
  },
  {
    id: 4,
    name: "Weather & Climate",
    description: "Weather patterns, climate adaptation, and seasonal planning",
    posts: 98,
    lastActivity: "1 day ago",
    color: "bg-sky-100 text-sky-800 border-sky-200",
    icon: "🌤️",
  },
]

const recentPosts = [
  {
    id: 1,
    title: "Tomato blight spreading in my greenhouse - need urgent help!",
    author: "Sarah Johnson",
    avatar: "/farmer-avatar.png",
    category: "Crop Diseases & Pests",
    replies: 12,
    views: 234,
    likes: 8,
    timeAgo: "2 hours ago",
    isUrgent: true,
  },
  {
    id: 2,
    title: "Best organic fertilizer for corn in clay soil?",
    author: "Mike Chen",
    avatar: "/placeholder.svg",
    category: "Soil & Fertilizers",
    replies: 7,
    views: 156,
    likes: 15,
    timeAgo: "4 hours ago",
    isUrgent: false,
  },
  {
    id: 3,
    title: "Comparing different irrigation systems - experiences?",
    author: "Emma Rodriguez",
    avatar: "/placeholder.svg",
    category: "Equipment & Tools",
    replies: 23,
    views: 445,
    likes: 31,
    timeAgo: "6 hours ago",
    isUrgent: false,
  },
  {
    id: 4,
    title: "Preparing for drought season - water conservation tips",
    author: "David Wilson",
    avatar: "/placeholder.svg",
    category: "Weather & Climate",
    replies: 18,
    views: 312,
    likes: 24,
    timeAgo: "1 day ago",
    isUrgent: false,
  },
]

const knowledgeArticles = [
  {
    id: 1,
    title: "Complete Guide to Integrated Pest Management",
    excerpt: "Learn sustainable pest control methods that protect your crops while preserving beneficial insects...",
    author: "Dr. Agricultural Expert",
    readTime: "8 min read",
    category: "Best Practices",
    image: "/placeholder-o2jt2.png",
    publishedAt: "2024-01-18",
    views: 1234,
  },
  {
    id: 2,
    title: "Understanding Soil pH and Its Impact on Crop Yield",
    excerpt: "Discover how soil pH affects nutrient availability and learn practical methods to optimize your soil...",
    author: "Prof. Soil Science",
    readTime: "6 min read",
    category: "Soil Health",
    image: "/placeholder-xowfd.png",
    publishedAt: "2024-01-15",
    views: 987,
  },
  {
    id: 3,
    title: "2024 Government Agricultural Subsidies and Schemes",
    excerpt: "Stay updated with the latest government programs and financial assistance available for farmers...",
    author: "KrishiSaarthi Team",
    readTime: "5 min read",
    category: "Government Schemes",
    image: "/placeholder-mkpic.png",
    publishedAt: "2024-01-12",
    views: 2156,
  },
]

const topContributors = [
  {
    id: 1,
    name: "Dr. Green Thumb",
    avatar: "/placeholder.svg",
    posts: 156,
    reputation: 2340,
    badge: "Expert",
    specialty: "Plant Pathology",
  },
  {
    id: 2,
    name: "Farmer Joe",
    avatar: "/farmer-avatar.png",
    posts: 89,
    reputation: 1890,
    badge: "Veteran",
    specialty: "Organic Farming",
  },
  {
    id: 3,
    name: "Soil Scientist",
    avatar: "/placeholder.svg",
    posts: 67,
    reputation: 1456,
    badge: "Specialist",
    specialty: "Soil Health",
  },
]

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState("")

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
              <Link href="/fertilizer-ai" className="text-muted-foreground hover:text-primary transition-colors">
                AI Recommendations
              </Link>
              <Link href="/community" className="text-primary font-medium">
                Community
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <Button variant="outline" asChild>
                <Link href="/auth/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/community/new-post">
                  <Plus className="h-4 w-4 mr-2" />
                  New Post
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Users className="h-12 w-12 text-primary" />
            <BookOpen className="h-12 w-12 text-secondary" />
          </div>
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Community & Knowledge Hub</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Connect with fellow farmers, share experiences, get expert advice, and access the latest agricultural
            knowledge and best practices.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              placeholder="Search discussions, articles, or ask a question..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-3 text-lg"
            />
          </div>
        </div>

        <Tabs defaultValue="forum" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="forum">Discussion Forum</TabsTrigger>
            <TabsTrigger value="knowledge">Knowledge Base</TabsTrigger>
            <TabsTrigger value="experts">Expert Network</TabsTrigger>
          </TabsList>

          {/* Forum Tab */}
          <TabsContent value="forum" className="mt-6">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {/* Forum Categories */}
                <Card>
                  <CardHeader>
                    <CardTitle>Discussion Categories</CardTitle>
                    <CardDescription>Choose a category to explore or start a new discussion</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {forumCategories.map((category) => (
                        <Link key={category.id} href={`/community/category/${category.id}`}>
                          <Card className="hover:shadow-md transition-shadow cursor-pointer">
                            <CardContent className="pt-4">
                              <div className="flex items-start gap-3">
                                <div className="text-2xl">{category.icon}</div>
                                <div className="flex-1">
                                  <h3 className="font-medium mb-1">{category.name}</h3>
                                  <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
                                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span>{category.posts} posts</span>
                                    <span>{category.lastActivity}</span>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Posts */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Recent Discussions</CardTitle>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Trending
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentPosts.map((post) => (
                        <Link key={post.id} href={`/community/post/${post.id}`}>
                          <div className="p-4 border border-border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                            <div className="flex items-start gap-3">
                              <Avatar>
                                <AvatarImage src={post.avatar || "/placeholder.svg"} />
                                <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-start justify-between mb-2">
                                  <h3 className="font-medium line-clamp-2 flex-1">
                                    {post.title}
                                    {post.isUrgent && (
                                      <Badge className="ml-2 bg-red-100 text-red-800 border-red-200">Urgent</Badge>
                                    )}
                                  </h3>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                                  <span>by {post.author}</span>
                                  <Badge variant="secondary">{post.category}</Badge>
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {post.timeAgo}
                                  </span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <MessageCircle className="h-3 w-3" />
                                    {post.replies} replies
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Eye className="h-3 w-3" />
                                    {post.views} views
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <ThumbsUp className="h-3 w-3" />
                                    {post.likes} likes
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Top Contributors */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      Top Contributors
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topContributors.map((contributor, index) => (
                        <div key={contributor.id} className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-muted-foreground">#{index + 1}</span>
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={contributor.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{contributor.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-sm">{contributor.name}</p>
                              <Badge variant="secondary" className="text-xs">
                                {contributor.badge}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{contributor.specialty}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{contributor.posts} posts</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                {contributor.reputation}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Community Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle>Community Stats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Total Members</span>
                        <span className="font-medium">12,456</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Total Posts</span>
                        <span className="font-medium">8,923</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Active Today</span>
                        <span className="font-medium">234</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Questions Answered</span>
                        <span className="font-medium">6,789</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Knowledge Base Tab */}
          <TabsContent value="knowledge" className="mt-6">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Latest Articles & Guides</CardTitle>
                    <CardDescription>Expert-written content to help you succeed in agriculture</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {knowledgeArticles.map((article) => (
                        <Link key={article.id} href={`/community/article/${article.id}`}>
                          <div className="flex gap-4 p-4 border border-border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                            <div className="w-32 h-24 rounded-lg overflow-hidden flex-shrink-0">
                              <img
                                src={article.image || "/placeholder.svg"}
                                alt={article.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <h3 className="font-serif font-bold text-lg line-clamp-2">{article.title}</h3>
                              </div>
                              <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{article.excerpt}</p>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>by {article.author}</span>
                                <Badge variant="secondary">{article.category}</Badge>
                                <span>{article.readTime}</span>
                                <span className="flex items-center gap-1">
                                  <Eye className="h-3 w-3" />
                                  {article.views}
                                </span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                {/* Article Categories */}
                <Card>
                  <CardHeader>
                    <CardTitle>Browse by Category</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {[
                        "Best Practices",
                        "Soil Health",
                        "Pest Management",
                        "Government Schemes",
                        "Technology",
                        "Sustainability",
                        "Market Trends",
                        "Weather & Climate",
                      ].map((category) => (
                        <Link
                          key={category}
                          href={`/community/articles/category/${category.toLowerCase().replace(" ", "-")}`}
                          className="block p-2 rounded-lg hover:bg-muted transition-colors"
                        >
                          <span className="text-sm">{category}</span>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Featured Content */}
                <Card>
                  <CardHeader>
                    <CardTitle>Featured This Week</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-primary/5 rounded-lg">
                        <h4 className="font-medium text-sm mb-1">Seasonal Farming Calendar 2024</h4>
                        <p className="text-xs text-muted-foreground">Complete planting and harvesting guide</p>
                      </div>
                      <div className="p-3 bg-secondary/5 rounded-lg">
                        <h4 className="font-medium text-sm mb-1">New Drought-Resistant Varieties</h4>
                        <p className="text-xs text-muted-foreground">Latest crop varieties for water conservation</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Expert Network Tab */}
          <TabsContent value="experts" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Connect with Agricultural Experts</CardTitle>
                <CardDescription>Get professional advice from certified agricultural specialists</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      name: "Dr. Plant Pathologist",
                      specialty: "Plant Diseases & Pest Control",
                      experience: "15+ years",
                      rating: 4.9,
                      consultations: 234,
                      avatar: "/placeholder.svg",
                    },
                    {
                      name: "Soil Health Expert",
                      specialty: "Soil Science & Fertility",
                      experience: "12+ years",
                      rating: 4.8,
                      consultations: 189,
                      avatar: "/placeholder.svg",
                    },
                    {
                      name: "Organic Farming Specialist",
                      specialty: "Sustainable Agriculture",
                      experience: "10+ years",
                      rating: 4.9,
                      consultations: 156,
                      avatar: "/placeholder.svg",
                    },
                  ].map((expert, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <Avatar className="h-16 w-16 mx-auto mb-4">
                            <AvatarImage src={expert.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{expert.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <h3 className="font-serif font-bold mb-1">{expert.name}</h3>
                          <p className="text-sm text-muted-foreground mb-2">{expert.specialty}</p>
                          <div className="flex items-center justify-center gap-1 mb-2">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">{expert.rating}</span>
                            <span className="text-sm text-muted-foreground">
                              ({expert.consultations} consultations)
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground mb-4">{expert.experience} experience</p>
                          <Button size="sm" className="w-full">
                            Book Consultation
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
