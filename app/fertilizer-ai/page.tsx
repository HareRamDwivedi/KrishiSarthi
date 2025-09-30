"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Leaf,
  Brain,
  Upload,
  Download,
  FileText,
  Beaker,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  ShoppingCart,
  Lightbulb,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const cropTypes = [
  "Tomatoes",
  "Corn",
  "Wheat",
  "Soybeans",
  "Potatoes",
  "Rice",
  "Cotton",
  "Lettuce",
  "Carrots",
  "Peppers",
  "Onions",
  "Beans",
]

const soilTypes = ["Clay", "Sandy", "Loam", "Silt", "Chalky", "Peaty"]

// Mock AI recommendation results
const mockRecommendations = {
  overallScore: 78,
  soilHealth: "Good",
  recommendations: [
    {
      id: 1,
      type: "Primary Fertilizer",
      product: "NPK 15-15-15 Balanced Fertilizer",
      reason:
        "Your soil shows balanced nutrient levels but could benefit from a complete NPK fertilizer to support tomato growth.",
      applicationRate: "2-3 lbs per 100 sq ft",
      timing: "Apply 2 weeks before planting and again at flowering",
      priority: "high",
      price: 34.99,
      image: "/npk-fertilizer-bag.png",
    },
    {
      id: 2,
      type: "Soil Amendment",
      product: "Organic Compost - Premium Grade",
      reason:
        "Your soil pH is slightly high. Organic compost will help lower pH naturally while improving soil structure.",
      applicationRate: "2-4 inches mixed into top 6 inches of soil",
      timing: "Apply 4-6 weeks before planting",
      priority: "medium",
      price: 28.99,
      image: "/organic-fertilizer-mix.png",
    },
    {
      id: 3,
      type: "Micronutrient Supplement",
      product: "Calcium-Magnesium Supplement",
      reason: "Tomatoes are prone to blossom end rot. This supplement will prevent calcium deficiency.",
      applicationRate: "Follow package instructions",
      timing: "Apply monthly during growing season",
      priority: "low",
      price: 19.99,
      image: "/placeholder-xowfd.png",
    },
  ],
  insights: [
    {
      type: "positive",
      message: "Your soil has excellent organic matter content (4.2%)",
    },
    {
      type: "warning",
      message: "Phosphorus levels are slightly low for optimal tomato production",
    },
    {
      type: "info",
      message: "Consider adding lime in fall to gradually adjust pH",
    },
  ],
}

export default function FertilizerAIPage() {
  const [activeTab, setActiveTab] = useState("input")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [formData, setFormData] = useState({
    cropType: "",
    soilType: "",
    fieldSize: "",
    pH: "",
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    organicMatter: "",
    previousCrop: "",
    plantingDate: "",
    location: "",
    additionalNotes: "",
  })

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsAnalyzing(false)
    setShowResults(true)
    setActiveTab("results")
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "positive":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "warning":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case "info":
        return <Lightbulb className="h-4 w-4 text-blue-600" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />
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
                Products
              </Link>
              <Link href="/fertilizer-ai" className="text-primary font-medium">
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
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Brain className="h-12 w-12 text-primary" />
            <Beaker className="h-12 w-12 text-secondary" />
          </div>
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4">AI Fertilizer Recommendations</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Get personalized fertilizer recommendations powered by AI. Input your soil data or upload lab reports to
            receive tailored suggestions for optimal crop growth.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="input">Soil Data Input</TabsTrigger>
            <TabsTrigger value="upload">Upload Lab Report</TabsTrigger>
            <TabsTrigger value="results" disabled={!showResults}>
              AI Recommendations
            </TabsTrigger>
          </TabsList>

          {/* Manual Input Tab */}
          <TabsContent value="input" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Crop & Field Information</CardTitle>
                  <CardDescription>Tell us about your crop and growing conditions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="cropType">Crop Type *</Label>
                      <Select
                        value={formData.cropType}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, cropType: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select crop" />
                        </SelectTrigger>
                        <SelectContent>
                          {cropTypes.map((crop) => (
                            <SelectItem key={crop} value={crop}>
                              {crop}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="soilType">Soil Type *</Label>
                      <Select
                        value={formData.soilType}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, soilType: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select soil type" />
                        </SelectTrigger>
                        <SelectContent>
                          {soilTypes.map((soil) => (
                            <SelectItem key={soil} value={soil}>
                              {soil}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fieldSize">Field Size (acres)</Label>
                      <Input
                        id="fieldSize"
                        type="number"
                        placeholder="e.g., 5.5"
                        value={formData.fieldSize}
                        onChange={(e) => setFormData((prev) => ({ ...prev, fieldSize: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        placeholder="City, State"
                        value={formData.location}
                        onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="previousCrop">Previous Crop</Label>
                      <Input
                        id="previousCrop"
                        placeholder="What was grown last season?"
                        value={formData.previousCrop}
                        onChange={(e) => setFormData((prev) => ({ ...prev, previousCrop: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="plantingDate">Planned Planting Date</Label>
                      <Input
                        id="plantingDate"
                        type="date"
                        value={formData.plantingDate}
                        onChange={(e) => setFormData((prev) => ({ ...prev, plantingDate: e.target.value }))}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Soil Test Results</CardTitle>
                  <CardDescription>Enter your soil test values (if available)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="pH">Soil pH</Label>
                      <Input
                        id="pH"
                        type="number"
                        step="0.1"
                        placeholder="6.5"
                        value={formData.pH}
                        onChange={(e) => setFormData((prev) => ({ ...prev, pH: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="organicMatter">Organic Matter (%)</Label>
                      <Input
                        id="organicMatter"
                        type="number"
                        step="0.1"
                        placeholder="3.2"
                        value={formData.organicMatter}
                        onChange={(e) => setFormData((prev) => ({ ...prev, organicMatter: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Nutrient Levels (ppm)</Label>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="nitrogen" className="text-sm">
                          Nitrogen (N)
                        </Label>
                        <Input
                          id="nitrogen"
                          type="number"
                          placeholder="25"
                          value={formData.nitrogen}
                          onChange={(e) => setFormData((prev) => ({ ...prev, nitrogen: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phosphorus" className="text-sm">
                          Phosphorus (P)
                        </Label>
                        <Input
                          id="phosphorus"
                          type="number"
                          placeholder="15"
                          value={formData.phosphorus}
                          onChange={(e) => setFormData((prev) => ({ ...prev, phosphorus: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="potassium" className="text-sm">
                          Potassium (K)
                        </Label>
                        <Input
                          id="potassium"
                          type="number"
                          placeholder="180"
                          value={formData.potassium}
                          onChange={(e) => setFormData((prev) => ({ ...prev, potassium: e.target.value }))}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="additionalNotes">Additional Notes</Label>
                    <Textarea
                      id="additionalNotes"
                      placeholder="Any additional information about your soil or growing conditions..."
                      value={formData.additionalNotes}
                      onChange={(e) => setFormData((prev) => ({ ...prev, additionalNotes: e.target.value }))}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 text-center">
              <Button size="lg" onClick={handleAnalyze} disabled={!formData.cropType || isAnalyzing}>
                {isAnalyzing ? (
                  <>
                    <Brain className="h-5 w-5 mr-2 animate-spin" />
                    Analyzing Soil Data...
                  </>
                ) : (
                  <>
                    <Brain className="h-5 w-5 mr-2" />
                    Get AI Recommendations
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          {/* Upload Tab */}
          <TabsContent value="upload" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload Lab Report</CardTitle>
                <CardDescription>
                  Upload your soil test report (PDF, CSV, or image) for automatic analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border rounded-lg p-12 text-center">
                  <Upload className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-medium mb-2">Upload Your Soil Test Report</h3>
                  <p className="text-muted-foreground mb-6">
                    Drag and drop your file here, or click to browse
                    <br />
                    Supported formats: PDF, CSV, JPG, PNG (max 10MB)
                  </p>
                  <Button variant="outline" className="bg-transparent">
                    <FileText className="h-4 w-4 mr-2" />
                    Choose File
                  </Button>
                </div>
                <div className="mt-6">
                  <h4 className="font-medium mb-2">Sample Report Format</h4>
                  <p className="text-sm text-muted-foreground">
                    For best results, ensure your report includes: pH, organic matter %, N-P-K levels, and soil type.
                    Our AI can extract data from most standard soil test formats.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Results Tab */}
          <TabsContent value="results" className="mt-6">
            {isAnalyzing ? (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-12">
                    <Brain className="h-16 w-16 text-primary mx-auto mb-4 animate-pulse" />
                    <h3 className="text-2xl font-serif font-bold mb-2">Analyzing Your Soil Data</h3>
                    <p className="text-muted-foreground mb-6">
                      Our AI is processing your soil information and generating personalized recommendations...
                    </p>
                    <Progress value={66} className="w-64 mx-auto" />
                  </div>
                </CardContent>
              </Card>
            ) : (
              showResults && (
                <div className="space-y-6">
                  {/* Overall Score */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-primary" />
                        Soil Health Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="text-4xl font-bold text-primary mb-2">{mockRecommendations.overallScore}</div>
                          <p className="text-muted-foreground">Overall Score</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600 mb-2">{mockRecommendations.soilHealth}</div>
                          <p className="text-muted-foreground">Soil Health Status</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600 mb-2">
                            {mockRecommendations.recommendations.length}
                          </div>
                          <p className="text-muted-foreground">Recommendations</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Key Insights */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Key Insights</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {mockRecommendations.insights.map((insight, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                            {getInsightIcon(insight.type)}
                            <p className="text-sm">{insight.message}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recommendations */}
                  <div className="space-y-4">
                    <h3 className="text-2xl font-serif font-bold">Personalized Recommendations</h3>
                    {mockRecommendations.recommendations.map((rec, index) => (
                      <Card key={rec.id}>
                        <CardContent className="pt-6">
                          <div className="flex gap-4">
                            <Image
                              src={rec.image || "/placeholder.svg"}
                              alt={rec.product}
                              width={100}
                              height={100}
                              className="rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <Badge className={getPriorityColor(rec.priority)} variant="outline">
                                    {rec.priority.toUpperCase()} PRIORITY
                                  </Badge>
                                  <h4 className="text-lg font-serif font-bold mt-2">{rec.product}</h4>
                                  <p className="text-sm text-muted-foreground">{rec.type}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-2xl font-bold text-primary">${rec.price}</p>
                                </div>
                              </div>
                              <p className="text-muted-foreground mb-4">{rec.reason}</p>
                              <div className="grid md:grid-cols-2 gap-4 mb-4">
                                <div>
                                  <p className="text-sm font-medium">Application Rate:</p>
                                  <p className="text-sm text-muted-foreground">{rec.applicationRate}</p>
                                </div>
                                <div>
                                  <p className="text-sm font-medium">Timing:</p>
                                  <p className="text-sm text-muted-foreground">{rec.timing}</p>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button size="sm">
                                  <ShoppingCart className="h-4 w-4 mr-1" />
                                  Add to Cart
                                </Button>
                                <Button size="sm" variant="outline" className="bg-transparent">
                                  View Details
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Export Options */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Export Recommendations</CardTitle>
                      <CardDescription>Save or share your personalized fertilizer recommendations</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-4">
                        <Button variant="outline" className="bg-transparent">
                          <Download className="h-4 w-4 mr-2" />
                          Download PDF Report
                        </Button>
                        <Button variant="outline" className="bg-transparent">
                          <FileText className="h-4 w-4 mr-2" />
                          Email Report
                        </Button>
                        <Button variant="outline" className="bg-transparent">
                          Save to My Account
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
