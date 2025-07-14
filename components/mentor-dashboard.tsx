"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import {
  MessageSquare,
  Star,
  CheckCircle,
  Clock,
  Users,
  Award,
  TrendingUp,
  FileText,
  Send,
  Mic,
  LogOut,
  Target,
} from "lucide-react"
import { ChatBot } from "@/components/chat-bot"

interface AssignedIdea {
  id: string
  name: string
  founder: string
  founderAvatar: string
  founderEmail: string
  description: string
  industry: string
  stage: "review" | "feedback-given" | "approved"
  submittedDate: string
  pitchDeck: string
  readinessScore: number
  feedback: string[]
  priority: "high" | "medium" | "low"
}

export function MentorDashboard() {
  const { toast } = useToast()
  const [selectedTab, setSelectedTab] = useState("assigned")
  const [feedbackText, setFeedbackText] = useState("")
  const [readinessRating, setReadinessRating] = useState("")

  // Mock mentor data
  const mentorStats = {
    name: "Dr. Lisa Rodriguez",
    email: "lisa@techmentor.com",
    avatar: "/placeholder.svg?height=40&width=40",
    expertise: ["Healthcare", "AI/ML", "SaaS"],
    totalReviews: 47,
    averageRating: 4.8,
    successfulStartups: 12,
    responseTime: "< 24 hours",
    joinDate: "June 2023",
  }

  const assignedIdeas: AssignedIdea[] = [
    {
      id: "1",
      name: "HealthTrack Pro",
      founder: "Dr. Sarah Chen",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      founderEmail: "sarah@healthtrack.com",
      description:
        "AI-powered comprehensive health monitoring app with predictive analytics for early disease detection and personalized health recommendations",
      industry: "Healthcare",
      stage: "review",
      submittedDate: "2024-03-15",
      pitchDeck: "healthtrack-pitch.pdf",
      readinessScore: 75,
      feedback: [],
      priority: "high",
    },
    {
      id: "2",
      name: "EduConnect",
      founder: "Priya Patel",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      founderEmail: "priya@educonnect.com",
      description: "Virtual classroom platform with AI tutoring and personalized learning paths for K-12 students",
      industry: "EdTech",
      stage: "feedback-given",
      submittedDate: "2024-03-10",
      pitchDeck: "educonnect-pitch.pdf",
      readinessScore: 85,
      feedback: [
        "Great concept with strong market potential",
        "Consider adding more details about user acquisition strategy",
        "Financial projections need refinement",
      ],
      priority: "medium",
    },
    {
      id: "3",
      name: "SmartFarm AI",
      founder: "James Wilson",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      founderEmail: "james@smartfarm.com",
      description:
        "IoT and AI-powered precision agriculture platform for optimizing crop yields and reducing resource consumption",
      industry: "AgTech",
      stage: "approved",
      submittedDate: "2024-03-08",
      pitchDeck: "smartfarm-pitch.pdf",
      readinessScore: 92,
      feedback: [
        "Excellent execution and clear value proposition",
        "Strong team with relevant experience",
        "Ready for investor presentations",
      ],
      priority: "low",
    },
  ]

  const recentActivity = [
    {
      id: "1",
      type: "feedback",
      message: "Provided feedback on HealthTrack Pro",
      timestamp: "2 hours ago",
    },
    {
      id: "2",
      type: "approval",
      message: "Approved SmartFarm AI for investor review",
      timestamp: "1 day ago",
    },
    {
      id: "3",
      type: "review",
      message: "Started reviewing EduConnect pitch",
      timestamp: "2 days ago",
    },
  ]

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "review":
        return "bg-yellow-100 text-yellow-800"
      case "feedback-given":
        return "bg-blue-100 text-blue-800"
      case "approved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case "review":
        return Clock
      case "feedback-given":
        return MessageSquare
      case "approved":
        return CheckCircle
      default:
        return Clock
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const submitFeedback = (ideaId: string) => {
    if (!feedbackText.trim() || !readinessRating) {
      toast({
        title: "Missing Information",
        description: "Please provide feedback and readiness rating.",
        variant: "destructive",
      })
      return
    }

    // In real app, this would submit to backend
    toast({
      title: "Feedback Submitted! ✅",
      description: "Your feedback has been sent to the founder.",
    })

    setFeedbackText("")
    setReadinessRating("")
  }

  const markAsInvestorReady = (ideaId: string) => {
    // In real app, this would update the backend
    toast({
      title: "Marked as Investor Ready! 🚀",
      description: "This startup is now visible to investors.",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={mentorStats.avatar || "/placeholder.svg"} alt={mentorStats.name} />
                <AvatarFallback>
                  {mentorStats.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold">Welcome, {mentorStats.name}! 🎓</h1>
                <p className="text-gray-600">
                  Expert Mentor • {mentorStats.expertise.join(", ")} • {mentorStats.totalReviews} Reviews
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="icon">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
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
                  <p className="text-sm font-medium text-gray-600">Total Reviews</p>
                  <p className="text-3xl font-bold">{mentorStats.totalReviews}</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +5 this month
                  </p>
                </div>
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Average Rating</p>
                  <p className="text-3xl font-bold">{mentorStats.averageRating}</p>
                  <div className="flex items-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(mentorStats.averageRating) ? "text-yellow-400 fill-current" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <Star className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Successful Startups</p>
                  <p className="text-3xl font-bold">{mentorStats.successfulStartups}</p>
                  <p className="text-xs text-purple-600 flex items-center mt-1">
                    <Award className="w-3 h-3 mr-1" />
                    Funded
                  </p>
                </div>
                <Award className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Response Time</p>
                  <p className="text-3xl font-bold">24h</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <Clock className="w-3 h-3 mr-1" />
                    Average
                  </p>
                </div>
                <Clock className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="assigned">Assigned Ideas</TabsTrigger>
            <TabsTrigger value="feedback">Give Feedback</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          {/* Assigned Ideas Tab */}
          <TabsContent value="assigned" className="space-y-6">
            <div className="grid gap-6">
              {assignedIdeas.map((idea) => {
                const StageIcon = getStageIcon(idea.stage)
                return (
                  <Card key={idea.id} className="venture-card-hover">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4 flex-1">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={idea.founderAvatar || "/placeholder.svg"} alt={idea.founder} />
                            <AvatarFallback>
                              {idea.founder
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-xl font-semibold">{idea.name}</h3>
                              <Badge className={getStageColor(idea.stage)}>
                                <StageIcon className="w-3 h-3 mr-1" />
                                {idea.stage.replace("-", " ").toUpperCase()}
                              </Badge>
                              <Badge className={getPriorityColor(idea.priority)}>
                                {idea.priority.toUpperCase()} PRIORITY
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">
                              Founded by {idea.founder} • {idea.founderEmail}
                            </p>
                            <p className="text-gray-700 mb-3">{idea.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <Badge variant="outline">{idea.industry}</Badge>
                              <span>Submitted: {new Date(idea.submittedDate).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Readiness Score */}
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">Current Readiness Score</h4>
                          <Badge variant="secondary">{idea.readinessScore}/100</Badge>
                        </div>
                        <Progress value={idea.readinessScore} className="h-2" />
                      </div>

                      {/* Previous Feedback */}
                      {idea.feedback.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-medium text-gray-900 mb-2">Previous Feedback:</h4>
                          <ul className="space-y-1">
                            {idea.feedback.map((feedback, index) => (
                              <li key={index} className="text-sm text-gray-600 flex items-start">
                                <span className="text-blue-500 mr-2">•</span>
                                {feedback}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex space-x-3">
                        <Button variant="outline" size="sm">
                          <FileText className="w-4 h-4 mr-2" />
                          View Pitch Deck
                        </Button>
                        {idea.stage === "review" && (
                          <Button
                            size="sm"
                            className="bg-gradient-to-r from-blue-600 to-purple-600"
                            onClick={() => setSelectedTab("feedback")}
                          >
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Provide Feedback
                          </Button>
                        )}
                        {idea.stage === "feedback-given" && idea.readinessScore >= 85 && (
                          <Button
                            size="sm"
                            className="bg-gradient-to-r from-green-600 to-blue-600"
                            onClick={() => markAsInvestorReady(idea.id)}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Mark as Investor Ready
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Give Feedback Tab */}
          <TabsContent value="feedback" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Provide Detailed Feedback</CardTitle>
                <CardDescription>
                  Help entrepreneurs improve their pitch and business model with your expert insights
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Select Idea */}
                <div>
                  <label className="block text-sm font-medium mb-2">Select Startup to Review</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a startup idea" />
                    </SelectTrigger>
                    <SelectContent>
                      {assignedIdeas
                        .filter((idea) => idea.stage === "review")
                        .map((idea) => (
                          <SelectItem key={idea.id} value={idea.id}>
                            {idea.name} - {idea.founder}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Feedback Text */}
                <div>
                  <label className="block text-sm font-medium mb-2">Detailed Feedback</label>
                  <Textarea
                    placeholder="Provide comprehensive feedback on the startup idea, business model, market opportunity, team, and areas for improvement..."
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    className="h-32"
                  />
                </div>

                {/* Readiness Rating */}
                <div>
                  <label className="block text-sm font-medium mb-2">Investor Readiness Rating</label>
                  <Select value={readinessRating} onValueChange={setReadinessRating}>
                    <SelectTrigger>
                      <SelectValue placeholder="Rate the startup's readiness" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low (Needs significant improvement)</SelectItem>
                      <SelectItem value="medium">Medium (Good potential, some refinement needed)</SelectItem>
                      <SelectItem value="high">High (Ready for investor presentations)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Quick Feedback Templates */}
                <div>
                  <label className="block text-sm font-medium mb-2">Quick Feedback Templates</label>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setFeedbackText(
                          feedbackText +
                            "Strengthen your value proposition by clearly articulating the unique benefits your solution provides. ",
                        )
                      }
                    >
                      <Target className="w-4 h-4 mr-2" />
                      Value Proposition
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setFeedbackText(
                          feedbackText +
                            "Provide more detailed market analysis including TAM, SAM, and competitive landscape. ",
                        )
                      }
                    >
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Market Analysis
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setFeedbackText(
                          feedbackText +
                            "Include more specific financial projections and key metrics for the next 3-5 years. ",
                        )
                      }
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Financial Projections
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setFeedbackText(
                          feedbackText + "Elaborate on your go-to-market strategy and customer acquisition plan. ",
                        )
                      }
                    >
                      <Users className="w-4 h-4 mr-2" />
                      Go-to-Market
                    </Button>
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex space-x-4">
                  <Button
                    onClick={() => submitFeedback("selected-idea")}
                    className="bg-gradient-to-r from-blue-600 to-purple-600"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Submit Feedback
                  </Button>
                  <Button variant="outline">
                    <Mic className="w-4 h-4 mr-2" />
                    Record Voice Note
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Approved Tab */}
          <TabsContent value="approved" className="space-y-6">
            <div className="grid gap-6">
              {assignedIdeas
                .filter((idea) => idea.stage === "approved")
                .map((idea) => (
                  <Card key={idea.id} className="venture-card-hover border-green-200">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={idea.founderAvatar || "/placeholder.svg"} alt={idea.founder} />
                            <AvatarFallback>
                              {idea.founder
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold text-green-800">{idea.name}</h3>
                            <p className="text-sm text-gray-600">
                              {idea.founder} • {idea.industry}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            INVESTOR READY
                          </Badge>
                          <Badge variant="secondary">{idea.readinessScore}/100</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest mentoring activities and interactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.message}</p>
                        <p className="text-sm text-gray-500">{activity.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Enhanced Chat Bot */}
      <ChatBot />
    </div>
  )
}
