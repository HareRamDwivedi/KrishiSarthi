"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Leaf, Upload, X, ArrowLeft, AlertCircle } from "lucide-react"
import Link from "next/link"

const categories = [
  "Crop Diseases & Pests",
  "Soil & Fertilizers",
  "Equipment & Tools",
  "Weather & Climate",
  "Seeds & Varieties",
  "Irrigation & Water",
  "Harvesting & Storage",
  "Market & Pricing",
  "Government Schemes",
  "General Discussion",
]

const tags = [
  "urgent",
  "beginner",
  "organic",
  "pest-control",
  "soil-health",
  "equipment",
  "weather",
  "fertilizer",
  "irrigation",
  "harvest",
  "market",
  "government",
]

export default function NewPostPage() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    content: "",
    selectedTags: [] as string[],
    isUrgent: false,
    allowComments: true,
    notifyReplies: true,
  })

  const handleTagToggle = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedTags: prev.selectedTags.includes(tag)
        ? prev.selectedTags.filter((t) => t !== tag)
        : [...prev.selectedTags, tag],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement post creation logic
    console.log("Creating post:", formData)
    // Redirect to the new post or community page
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
            <div className="flex items-center gap-3">
              <Button variant="outline" asChild>
                <Link href="/community">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Community
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Start a New Discussion</h2>
          <p className="text-muted-foreground">
            Share your question, experience, or knowledge with the KrishiSaarthi community
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Post Details</CardTitle>
              <CardDescription>Provide the basic information about your post</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., How to treat tomato blight in greenhouse conditions?"
                  value={formData.title}
                  onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Be specific and descriptive. Good titles get more helpful responses.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select the most relevant category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Description *</Label>
                <Textarea
                  id="content"
                  placeholder="Describe your question, problem, or share your knowledge in detail. Include relevant information like crop type, location, symptoms, what you've tried, etc."
                  value={formData.content}
                  onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                  rows={8}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  The more details you provide, the better help you'll receive from the community.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Tags and Options */}
          <Card>
            <CardHeader>
              <CardTitle>Tags and Options</CardTitle>
              <CardDescription>Help others find your post and set your preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Tags (select up to 5)</Label>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant={formData.selectedTags.includes(tag) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => handleTagToggle(tag)}
                    >
                      {tag}
                      {formData.selectedTags.includes(tag) && <X className="h-3 w-3 ml-1" />}
                    </Badge>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Tags help categorize your post and make it easier for others to find.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isUrgent"
                    checked={formData.isUrgent}
                    onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, isUrgent: checked as boolean }))}
                  />
                  <Label htmlFor="isUrgent" className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    Mark as urgent (for time-sensitive issues)
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="allowComments"
                    checked={formData.allowComments}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({ ...prev, allowComments: checked as boolean }))
                    }
                  />
                  <Label htmlFor="allowComments">Allow comments and replies</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="notifyReplies"
                    checked={formData.notifyReplies}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({ ...prev, notifyReplies: checked as boolean }))
                    }
                  />
                  <Label htmlFor="notifyReplies">Notify me of new replies via email</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Attachments */}
          <Card>
            <CardHeader>
              <CardTitle>Attachments (Optional)</CardTitle>
              <CardDescription>Upload images to help illustrate your question or problem</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Upload Images</h3>
                <p className="text-muted-foreground mb-4">
                  Drag and drop your images here, or click to browse
                  <br />
                  Supported formats: JPG, PNG, GIF (max 5MB each, up to 5 images)
                </p>
                <Button type="button" variant="outline" className="bg-transparent">
                  Choose Files
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Community Guidelines */}
          <Card>
            <CardHeader>
              <CardTitle>Community Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground space-y-2">
                <p>• Be respectful and helpful to fellow farmers</p>
                <p>• Provide accurate information and cite sources when possible</p>
                <p>• Stay on topic and choose the appropriate category</p>
                <p>• Use clear, descriptive titles and detailed descriptions</p>
                <p>• Search existing posts before asking duplicate questions</p>
                <p>• Follow up on your posts and thank those who help</p>
              </div>
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex gap-4 justify-end">
            <Button type="button" variant="outline" asChild>
              <Link href="/community">Cancel</Link>
            </Button>
            <Button type="button" variant="outline" className="bg-transparent">
              Save as Draft
            </Button>
            <Button type="submit">Publish Post</Button>
          </div>
        </form>
      </div>
    </div>
  )
}
