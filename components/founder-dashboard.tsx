"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Rocket,
  MessageSquare,
  Star,
  Eye,
  Edit,
  Plus,
  Clock,
  CheckCircle,
  DollarSign,
  Target,
  Trophy,
  TrendingUp,
  Users,
  Calendar,
  Award,
  LogOut,
} from "lucide-react"
import Link from "next/link"
import { ChatBot } from "@/components/chat-bot"
import type { LucideIcon } from "lucide-react"

interface Idea {
  id: string
  name: string
  status: "draft" | "under-review" | "improving" | "pitch-ready" | "funded"
  description: string
  industry: string
  submittedDate: string
  views: number
  feedback: number
  fundingGoal: string
  progress: number
  aiScore: number
  predictedSuccess: number
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: LucideIcon
  earned: boolean
  xp: number
}

export function FounderDashboard() {
  const [selectedTab, setSelectedTab] = useState("ideas")

  // Mock data
  const userStats = {
    name: "Sarah Chen",
    email: "sarah@techflow.com",
    avatar: "/placeholder.svg?height=40&width=40",
    xp: 1250,
    level: 3,
    nextLevelXP: 1500,
    totalIdeas: 3,
    fundedIdeas: 1,
    totalViews: 847,
    totalFeedback: 12,
    joinDate: "January 2024",
  }

  const ideas: Idea[] = [
    {
      id: "1",
      name: "EcoSmart Solutions",
      status: "funded",
      description: "AI-powered energy management system for smart homes",
      industry: "Technology",
      submittedDate: "2024-01-15",
      views: 324,
      feedback: 8,
      fundingGoal: "$500K",
      progress: 100,
      aiScore: 92,
      predictedSuccess: 85,
    },
    {
      id: "2",
      name: "HealthTrack Pro",
      status: "pitch-ready",
      description: "Comprehensive health monitoring app with AI insights",
      industry: "Healthcare",
      submittedDate: "2024-02-20",
      views: 256,
      feedback: 4,
      fundingGoal: "$250K",
      progress: 85,
      aiScore: 88,
      predictedSuccess: 78,
    },
    {
      id: "3",
      name: "EduConnect",
      status: "improving",
      description: "Virtual classroom platform for remote learning",
      industry: "Education",
      submittedDate: "2024-03-10",
      views: 167,
      feedback: 6,
      fundingGoal: "$150K",
      progress: 60,
      aiScore: 75,
      predictedSuccess: 65,
    },
  ]

  const achievements: Achievement[] = [
    {
      id: "1",
      title: "First Submission",
      description: "Submit your first startup idea",
      icon: Rocket,
      earned: true,
      xp: 100,
    },
    {
      id: "2",
      title: "Pitch Pro",
      description: "Get your idea to pitch-ready status",
      icon: Target,
      earned: true,
      xp: 250,
    },
    {
      id: "3",
      title: "Funded Founder",
      description: "Successfully secure funding",
      icon: DollarSign,
      earned: true,
      xp: 500,
    },
    {
      id: "4",
      title: "Global Submitter",
      description: "Submit ideas from 3 different industries",
      icon: Trophy,
      earned: false,
      xp: 300,
    },
    {
      id: "5",
      title: "Community Star",
      description: "Receive 50+ total views across all ideas",
      icon: Star,
      earned: true,
      xp: 200,
    },
  ]

  const recentFeedback = [
    {
      id: "1",
      ideaName: "HealthTrack Pro",
      mentor: "Dr. Michael Johnson",
      mentorAvatar: "/placeholder.svg?height=32&width=32",
      feedback: "Great concept! Consider adding more details about your data privacy measures and HIPAA compliance.",
      rating: 4,
      date: "2024-03-15",
      type: "improvement",
    },
    {
      id: "2",
      ideaName: "EduConnect",
      mentor: "Lisa Rodriguez",
      mentorAvatar: "/placeholder.svg?height=32&width=32",
      feedback: "The market opportunity is huge. Focus on your unique value proposition and competitive advantages.",
      rating: 5,
      date: "2024-03-12",
      type: "positive",
    },
    {
      id: "3",
      ideaName: "EcoSmart Solutions",
      mentor: "James Wilson",
      mentorAvatar: "/placeholder.svg?height=32&width=32",
      feedback: "Excellent execution! This idea has strong potential for Series A funding.",
      rating: 5,
      date: "2024-03-08",
      type: "positive",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft":
        return "bg-gray-100 text-gray-800"
      case "under-review":
        return "bg-yellow-100 text-yellow-800"
      case "improving":
        return "bg-blue-100 text-blue-800"
      case "pitch-ready":
        return "bg-green-100 text-green-800"
      case "funded":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "draft":
        return Clock
      case "under-review":
        return Eye
      case "improving":
        return Edit
      case "pitch-ready":
        return CheckCircle
      case "funded":
        return DollarSign
      default:
        return Clock
    }
  }

  const getAIScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-blue-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={userStats.avatar || "/placeholder.svg"} alt={userStats.name} />
                <AvatarFallback>
                  {userStats.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold">Welcome back, {userStats.name}! 👋</h1>
                <p className="text-gray-600">
                  Level {userStats.level} Entrepreneur • Member since {userStats.joinDate}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/submit-idea">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Submit New Idea
                </Button>
              </Link>
              <Button variant="outline" size="icon">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* XP Progress */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Level {userStats.level} Progress</span>
              <span className="text-sm text-gray-600">
                {userStats.xp} / {userStats.nextLevelXP} XP
              </span>
            </div>
            <Progress value={(userStats.xp / userStats.nextLevelXP) * 100} className="h-2" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Ideas</p>
                  <p className="text-3xl font-bold">{userStats.totalIdeas}</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +1 this month
                  </p>
                </div>
                <Rocket className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Views</p>
                  <p className="text-3xl font-bold">{userStats.totalViews}</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +23 this week
                  </p>
                </div>
                <Eye className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Feedback Received</p>
                  <p className="text-3xl font-bold">{userStats.totalFeedback}</p>
                  <p className="text-xs text-blue-600 flex items-center mt-1">
                    <MessageSquare className="w-3 h-3 mr-1" />2 new
                  </p>
                </div>
                <MessageSquare className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Funded Ideas</p>
                  <p className="text-3xl font-bold">{userStats.fundedIdeas}</p>
                  <p className="text-xs text-purple-600 flex items-center mt-1">
                    <Award className="w-3 h-3 mr-1" />
                    $500K raised
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="ideas">My Ideas</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* My Ideas Tab */}
          <TabsContent value="ideas" className="space-y-6">
            <div className="grid gap-6">
              {ideas.map((idea) => {
                const StatusIcon = getStatusIcon(idea.status)
                return (
                  <Card key={idea.id} className="venture-card-hover">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-semibold">{idea.name}</h3>
                            <Badge className={getStatusColor(idea.status)}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {idea.status.replace("-", " ").toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-gray-600 mb-3">{idea.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {new Date(idea.submittedDate).toLocaleDateString()}
                            </span>
                            <span className="flex items-center">
                              <Eye className="w-4 h-4 mr-1" />
                              {idea.views} views
                            </span>
                            <span className="flex items-center">
                              <MessageSquare className="w-4 h-4 mr-1" />
                              {idea.feedback} feedback
                            </span>
                            <Badge variant="outline">{idea.industry}</Badge>
                          </div>
                        </div>
                        <div className="text-right ml-6">
                          <p className="text-sm text-gray-600 mb-1">Funding Goal</p>
                          <p className="text-lg font-semibold">{idea.fundingGoal}</p>
                        </div>
                      </div>

                      {/* AI Insights */}
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">AI Insights</h4>
                          <Badge variant="secondary">Powered by VentureAI</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">AI Quality Score</p>
                            <p className={`text-2xl font-bold ${getAIScoreColor(idea.aiScore)}`}>{idea.aiScore}/100</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Success Prediction</p>
                            <p className={`text-2xl font-bold ${getAIScoreColor(idea.predictedSuccess)}`}>
                              {idea.predictedSuccess}%
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">Progress to Investor Ready</span>
                          <span className="text-sm text-gray-600">{idea.progress}%</span>
                        </div>
                        <Progress value={idea.progress} className="h-2" />
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-3">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        {idea.status === "pitch-ready" && (
                          <Button size="sm" className="bg-gradient-to-r from-green-600 to-blue-600">
                            <Users className="w-4 h-4 mr-2" />
                            Connect Investors
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Feedback Tab */}
          <TabsContent value="feedback" className="space-y-6">
            <div className="grid gap-6">
              {recentFeedback.map((feedback) => (
                <Card key={feedback.id} className="venture-card-hover">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={feedback.mentorAvatar || "/placeholder.svg"} alt={feedback.mentor} />
                        <AvatarFallback>
                          {feedback.mentor
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-semibold">{feedback.mentor}</h4>
                            <p className="text-sm text-gray-600">
                              Feedback on <span className="font-medium">{feedback.ideaName}</span>
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center space-x-1 mb-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < feedback.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-xs text-gray-500">{feedback.date}</p>
                          </div>
                        </div>
                        <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{feedback.feedback}</p>
                        <div className="flex items-center justify-between mt-3">
                          <Badge variant={feedback.type === "positive" ? "default" : "secondary"}>
                            {feedback.type === "positive" ? "Positive" : "Improvement"}
                          </Badge>
                          <Button variant="outline" size="sm">
                            Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement) => (
                <Card
                  key={achievement.id}
                  className={`venture-card-hover ${achievement.earned ? "bg-gradient-to-br from-green-50 to-blue-50" : ""}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${achievement.earned ? "bg-gradient-to-br from-green-600 to-blue-600" : "bg-gray-200"}`}
                      >
                        <achievement.icon
                          className={`w-6 h-6 ${achievement.earned ? "text-white" : "text-gray-400"}`}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{achievement.title}</h3>
                        <p className="text-sm text-gray-600">{achievement.description}</p>
                        <div className="flex items-center justify-between mt-2">
                          <Badge variant={achievement.earned ? "default" : "secondary"}>
                            {achievement.earned ? "Earned" : "Locked"}
                          </Badge>
                          <span className="text-sm font-medium text-blue-600">+{achievement.xp} XP</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Idea Performance</CardTitle>
                  <CardDescription>Views and engagement over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Chart visualization would go here</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Funding Progress</CardTitle>
                  <CardDescription>Track your funding journey</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {ideas.map((idea) => (
                      <div key={idea.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{idea.name}</p>
                          <p className="text-sm text-gray-600">{idea.fundingGoal}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{idea.progress}%</p>
                          <Progress value={idea.progress} className="w-20 h-2" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Enhanced Chat Bot */}
      <ChatBot />
    </div>
  )
}
