"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Leaf, Search, Brain, Download, Eye, Calendar, TrendingUp } from "lucide-react"
import Link from "next/link"

// Mock recommendation history data
const recommendationHistory = [
  {
    id: "REC-2024-001",
    date: "2024-01-20",
    cropType: "Tomatoes",
    fieldSize: "5.5 acres",
    location: "California, USA",
    overallScore: 78,
    soilHealth: "Good",
    recommendationsCount: 3,
    status: "active",
  },
  {
    id: "REC-2024-002",
    date: "2024-01-15",
    cropType: "Corn",
    fieldSize: "12 acres",
    location: "Iowa, USA",
    overallScore: 85,
    soilHealth: "Excellent",
    recommendationsCount: 2,
    status: "implemented",
  },
  {
    id: "REC-2024-003",
    date: "2024-01-10",
    cropType: "Wheat",
    fieldSize: "8 acres",
    location: "Kansas, USA",
    overallScore: 72,
    soilHealth: "Fair",
    recommendationsCount: 4,
    status: "archived",
  },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "active":
      return <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>
    case "implemented":
      return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Implemented</Badge>
    case "archived":
      return <Badge className="bg-gray-100 text-gray-800 border-gray-200">Archived</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

const getScoreColor = (score: number) => {
  if (score >= 80) return "text-green-600"
  if (score >= 60) return "text-yellow-600"
  return "text-red-600"
}

export default function RecommendationHistoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredRecommendations = recommendationHistory.filter((rec) => {
    const matchesSearch =
      rec.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.cropType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || rec.status === statusFilter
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
              <Link href="/fertilizer-ai" className="text-muted-foreground hover:text-primary transition-colors">
                New Analysis
              </Link>
              <Link href="/fertilizer-ai/history" className="text-primary font-medium">
                History
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <Button asChild>
                <Link href="/fertilizer-ai">New Analysis</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Recommendation History</h2>
          <p className="text-muted-foreground">View and manage your past AI fertilizer recommendations</p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search by ID, crop type, or location..."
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
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="implemented">Implemented</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Recommendations List */}
        <div className="space-y-4">
          {filteredRecommendations.length === 0 ? (
            <div className="text-center py-12">
              <Brain className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-2xl font-serif font-bold mb-2">No recommendations found</h3>
              <p className="text-muted-foreground mb-6">
                {searchQuery || statusFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "You haven't created any AI recommendations yet"}
              </p>
              <Button asChild>
                <Link href="/fertilizer-ai">Create First Analysis</Link>
              </Button>
            </div>
          ) : (
            filteredRecommendations.map((rec) => (
              <Card key={rec.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-serif font-bold">{rec.id}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(rec.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="text-right">{getStatusBadge(rec.status)}</div>
                  </div>

                  <div className="grid md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm font-medium">Crop Type</p>
                      <p className="text-sm text-muted-foreground">{rec.cropType}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Field Size</p>
                      <p className="text-sm text-muted-foreground">{rec.fieldSize}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Location</p>
                      <p className="text-sm text-muted-foreground">{rec.location}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Soil Health</p>
                      <p className="text-sm text-muted-foreground">{rec.soilHealth}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">Score:</span>
                        <span className={`text-lg font-bold ${getScoreColor(rec.overallScore)}`}>
                          {rec.overallScore}
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground">{rec.recommendationsCount} recommendations</div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <Download className="h-4 w-4 mr-1" />
                        Export
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Summary Stats */}
        {filteredRecommendations.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Summary Statistics</CardTitle>
              <CardDescription>Overview of your recommendation history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-primary">{recommendationHistory.length}</p>
                  <p className="text-sm text-muted-foreground">Total Analyses</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">
                    {Math.round(
                      recommendationHistory.reduce((sum, rec) => sum + rec.overallScore, 0) /
                        recommendationHistory.length,
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">Avg. Score</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">
                    {recommendationHistory.filter((rec) => rec.status === "implemented").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Implemented</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-600">
                    {recommendationHistory.reduce((sum, rec) => sum + rec.recommendationsCount, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Recommendations</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
