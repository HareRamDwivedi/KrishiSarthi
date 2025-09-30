"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  Leaf,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Share2,
  Flag,
  Clock,
  Eye,
  Award,
  ArrowLeft,
  Send,
} from "lucide-react"
import Link from "next/link"

// Mock post data
const postData = {
  id: 1,
  title: "Tomato blight spreading in my greenhouse - need urgent help!",
  content: `I'm dealing with what appears to be late blight in my greenhouse tomatoes. The symptoms started appearing about a week ago:

- Dark, water-soaked spots on leaves
- White fuzzy growth on the undersides of leaves
- Some fruits showing dark, firm lesions
- Rapid spread despite controlled environment

I've been growing tomatoes in this greenhouse for 3 years without major issues. This season I'm growing Cherokee Purples and San Marzanos. The greenhouse has good ventilation, and I've been careful with watering (drip irrigation, avoiding leaf wetness).

What I've tried so far:
- Removed affected leaves immediately
- Increased ventilation
- Applied copper fungicide 3 days ago

The spread seems to be slowing but I'm worried about losing the entire crop. Has anyone dealt with late blight in greenhouse conditions? What treatments worked for you?

Location: Northern California
Greenhouse: 20x30 ft, polycarbonate
Varieties: Cherokee Purple, San Marzano
Planting date: March 15th`,
  author: {
    name: "Sarah Johnson",
    avatar: "/farmer-avatar.png",
    reputation: 1250,
    posts: 45,
    joinDate: "2022-03-15",
    badge: "Active Member",
    location: "Northern California",
  },
  category: "Crop Diseases & Pests",
  tags: ["urgent", "tomatoes", "blight", "greenhouse", "disease"],
  createdAt: "2024-01-20T10:30:00Z",
  views: 234,
  likes: 8,
  dislikes: 0,
  replies: 12,
  isUrgent: true,
  images: ["/tomato-blight-1.png", "/tomato-blight-2.png"],
}

const replies = [
  {
    id: 1,
    author: {
      name: "Dr. Plant Expert",
      avatar: "/placeholder.svg",
      reputation: 3450,
      badge: "Expert",
      specialty: "Plant Pathology",
    },
    content: `This definitely looks like late blight (Phytophthora infestans). You're on the right track with your treatment approach. Here are my recommendations:

**Immediate actions:**
1. Continue removing affected plant parts - be aggressive about this
2. Improve air circulation even more if possible
3. Switch to a systemic fungicide like Ridomil or Previcur

**Prevention for future:**
- Consider resistant varieties like 'Mountain Fresh Plus' or 'Iron Lady'
- Install fans for better air movement
- Monitor humidity levels (keep below 85%)

The copper fungicide was a good start, but for late blight, you need something stronger. Also, make sure to dispose of infected plant material properly - don't compost it.

Good luck! Feel free to ask if you need specific product recommendations.`,
    createdAt: "2024-01-20T11:15:00Z",
    likes: 15,
    isExpert: true,
    isBestAnswer: true,
  },
  {
    id: 2,
    author: {
      name: "Mike Chen",
      avatar: "/placeholder.svg",
      reputation: 890,
      badge: "Regular",
    },
    content: `I had the same issue last year! Dr. Plant Expert's advice is spot on. I used Ridomil and it stopped the spread within a week. 

One thing I'd add - check your irrigation system. Even with drip irrigation, if there's any splashing or the humidity gets too high, it can create perfect conditions for blight.

Also, consider installing a dehumidifier if you don't have one already. It made a huge difference in my greenhouse.`,
    createdAt: "2024-01-20T12:30:00Z",
    likes: 6,
    isExpert: false,
  },
  {
    id: 3,
    author: {
      name: "Emma Rodriguez",
      avatar: "/placeholder.svg",
      reputation: 1120,
      badge: "Active Member",
    },
    content: `So sorry to hear about this! Late blight is every tomato grower's nightmare. 

Have you considered biological controls? I've had success with Bacillus subtilis-based products as a preventive measure. They won't cure existing infections but can help prevent spread to healthy plants.

Also, make sure you're not over-fertilizing with nitrogen - it can make plants more susceptible to diseases.`,
    createdAt: "2024-01-20T14:45:00Z",
    likes: 4,
    isExpert: false,
  },
]

export default function PostDetailPage({ params }: { params: { id: string } }) {
  const [newReply, setNewReply] = useState("")
  const [userVote, setUserVote] = useState<"up" | "down" | null>(null)

  const handleVote = (type: "up" | "down") => {
    setUserVote(userVote === type ? null : type)
  }

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement reply submission
    console.log("Submitting reply:", newReply)
    setNewReply("")
  }

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours} hours ago`
    return `${Math.floor(diffInHours / 24)} days ago`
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
        {/* Main Post */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary">{postData.category}</Badge>
                  {postData.isUrgent && <Badge className="bg-red-100 text-red-800 border-red-200">Urgent</Badge>}
                  {postData.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <CardTitle className="text-2xl font-serif mb-4">{postData.title}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={postData.author.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{postData.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{postData.author.name}</span>
                    <Badge variant="secondary" className="text-xs">
                      {postData.author.badge}
                    </Badge>
                  </div>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatTimeAgo(postData.createdAt)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {postData.views} views
                  </span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none mb-6">
              <div className="whitespace-pre-wrap text-foreground">{postData.content}</div>
            </div>

            {/* Post Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleVote("up")}
                    className={userVote === "up" ? "text-green-600" : ""}
                  >
                    <ThumbsUp className="h-4 w-4 mr-1" />
                    {postData.likes}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleVote("down")}
                    className={userVote === "down" ? "text-red-600" : ""}
                  >
                    <ThumbsDown className="h-4 w-4 mr-1" />
                    {postData.dislikes}
                  </Button>
                </div>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MessageCircle className="h-4 w-4" />
                  {postData.replies} replies
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Share2 className="h-4 w-4 mr-1" />
                  Share
                </Button>
                <Button variant="ghost" size="sm">
                  <Flag className="h-4 w-4 mr-1" />
                  Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Author Info Sidebar */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg">About the Author</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={postData.author.avatar || "/placeholder.svg"} />
                <AvatarFallback>{postData.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium">{postData.author.name}</h3>
                  <Badge variant="secondary">{postData.author.badge}</Badge>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p>{postData.author.location}</p>
                  <p>
                    {postData.author.posts} posts • {postData.author.reputation} reputation
                  </p>
                  <p>Member since {new Date(postData.author.joinDate).getFullYear()}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="bg-transparent">
                Follow
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Replies Section */}
        <Card>
          <CardHeader>
            <CardTitle>{postData.replies} Replies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {replies.map((reply, index) => (
                <div key={reply.id}>
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={reply.author.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{reply.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{reply.author.name}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {reply.author.badge}
                        </Badge>
                        {reply.isExpert && <Award className="h-4 w-4 text-yellow-500" />}
                        {reply.isBestAnswer && (
                          <Badge className="bg-green-100 text-green-800 border-green-200">Best Answer</Badge>
                        )}
                        <span className="text-sm text-muted-foreground">{formatTimeAgo(reply.createdAt)}</span>
                      </div>
                      {reply.author.specialty && (
                        <p className="text-xs text-muted-foreground mb-2">{reply.author.specialty}</p>
                      )}
                      <div className="prose prose-sm max-w-none mb-3">
                        <div className="whitespace-pre-wrap text-foreground">{reply.content}</div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm">
                          <ThumbsUp className="h-3 w-3 mr-1" />
                          {reply.likes}
                        </Button>
                        <Button variant="ghost" size="sm">
                          Reply
                        </Button>
                        {!reply.isBestAnswer && (
                          <Button variant="ghost" size="sm" className="text-green-600">
                            Mark as Best Answer
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                  {index < replies.length - 1 && <Separator className="mt-6" />}
                </div>
              ))}
            </div>

            {/* Reply Form */}
            <Separator className="my-6" />
            <form onSubmit={handleReplySubmit}>
              <div className="space-y-4">
                <h3 className="font-medium">Add Your Reply</h3>
                <Textarea
                  placeholder="Share your knowledge, experience, or ask for clarification..."
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  rows={4}
                />
                <div className="flex justify-end">
                  <Button type="submit" disabled={!newReply.trim()}>
                    <Send className="h-4 w-4 mr-2" />
                    Post Reply
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
