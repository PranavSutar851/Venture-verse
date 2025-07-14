"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  Heart,
  Download,
  Eye,
  DollarSign,
  TrendingUp,
  Users,
  Calendar,
  MapPin,
  Star,
  LogOut,
  Building,
  Target,
  Zap,
} from "lucide-react"
import { ChatBot } from "@/components/chat-bot"

interface StartupIdea {
  id: string
  name: string
  founder: string
  founderAvatar: string
  description: string
  industry: string
  country: string
  stage: "seed" | "series-a" | "series-b" | "growth"
  fundingGoal: string
  raised: string
  valuation: string
  aiScore: number
  successPrediction: number
  views: number
  bookmarked: boolean
  pitchDeck: string
  submittedDate: string
  tags: string[]
  teamSize: number
  revenue: string
  customers: number
}

export function InvestorDashboard() {
  const [selectedTab, setSelectedTab] = useState("discover")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedIndustry, setSelectedIndustry] = useState("all")
  const [selectedStage, setSelectedStage] = useState("all")
  const [selectedCountry, setSelectedCountry] = useState("all")

  // Mock investor data
  const investorStats = {
    name: "Michael Rodriguez",
    email: "michael@venturecapital.com",
    avatar: "/placeholder.svg?height=40&width=40",
    company: "TechVenture Capital",
    totalInvestments: 23,
    portfolioValue: "$12.5M",
    activeDeals: 5,
    successRate: 78,
    joinDate: "March 2023",
  }

  const startupIdeas: StartupIdea[] = [
    {
      id: "1",
      name: "HealthTrack Pro",
      founder: "Dr. Sarah Chen",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      description:
        "AI-powered comprehensive health monitoring app with predictive analytics for early disease detection",
      industry: "Healthcare",
      country: "United States",
      stage: "seed",
      fundingGoal: "$500K",
      raised: "$150K",
      valuation: "$2M",
      aiScore: 92,
      successPrediction: 85,
      views: 324,
      bookmarked: true,
      pitchDeck: "healthtrack-pitch.pdf",
      submittedDate: "2024-03-15",
      tags: ["AI", "Healthcare", "Mobile", "B2C"],
      teamSize: 4,
      revenue: "$25K MRR",
      customers: 1200,
    },
    {
      id: "2",
      name: "EcoSmart Solutions",
      founder: "James Wilson",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      description: "Smart energy management system for homes and businesses using IoT and machine learning",
      industry: "CleanTech",
      country: "Germany",
      stage: "series-a",
      fundingGoal: "$2M",
      raised: "$800K",
      valuation: "$8M",
      aiScore: 88,
      successPrediction: 82,
      views: 567,
      bookmarked: false,
      pitchDeck: "ecosmart-pitch.pdf",
      submittedDate: "2024-03-10",
      tags: ["IoT", "CleanTech", "B2B", "SaaS"],
      teamSize: 8,
      revenue: "$120K MRR",
      customers: 450,
    },
    {
      id: "3",
      name: "EduConnect",
      founder: "Priya Patel",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      description: "Virtual classroom platform with AI tutoring and personalized learning paths",
      industry: "EdTech",
      country: "India",
      stage: "seed",
      fundingGoal: "$300K",
      raised: "$75K",
      valuation: "$1.5M",
      aiScore: 85,
      successPrediction: 78,
      views: 289,
      bookmarked: true,
      pitchDeck: "educonnect-pitch.pdf",
      submittedDate: "2024-03-08",
      tags: ["EdTech", "AI", "B2B", "SaaS"],
      teamSize: 5,
      revenue: "$15K MRR",
      customers: 800,
    },
    {
      id: "4",
      name: "FinFlow",
      founder: "Alex Thompson",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      description: "Automated financial planning and investment platform for small businesses",
      industry: "FinTech",
      country: "United Kingdom",
      stage: "series-a",
      fundingGoal: "$1.5M",
      raised: "$600K",
      valuation: "$6M",
      aiScore: 90,
      successPrediction: 88,
      views: 445,
      bookmarked: false,
      pitchDeck: "finflow-pitch.pdf",
      submittedDate: "2024-03-05",
      tags: ["FinTech", "B2B", "SaaS", "AI"],
      teamSize: 6,
      revenue: "$85K MRR",
      customers: 320,
    },
  ]

  const myInvestments = [
    {
      id: "1",
      name: "TechFlow Solutions",
      founder: "Sarah Chen",
      invested: "$100K",
      equity: "8%",
      currentValuation: "$5M",
      status: "growing",
      lastUpdate: "2024-03-10",
    },
    {
      id: "2",
      name: "GreenEnergy Pro",
      founder: "Mike Johnson",
      invested: "$250K",
      equity: "12%",
      currentValuation: "$8M",
      status: "series-a",
      lastUpdate: "2024-03-08",
    },
  ]

  const filteredIdeas = startupIdeas.filter((idea) => {
    const matchesSearch =
      idea.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.founder.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesIndustry = selectedIndustry === "all" || idea.industry === selectedIndustry
    const matchesStage = selectedStage === "all" || idea.stage === selectedStage
    const matchesCountry = selectedCountry === "all" || idea.country === selectedCountry

    return matchesSearch && matchesIndustry && matchesStage && matchesCountry
  })

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "seed":
        return "bg-green-100 text-green-800"
      case "series-a":
        return "bg-blue-100 text-blue-800"
      case "series-b":
        return "bg-purple-100 text-purple-800"
      case "growth":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getAIScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-blue-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const toggleBookmark = (ideaId: string) => {
    // In real app, this would update the backend
    console.log(`Toggling bookmark for idea ${ideaId}`)
  }

  const expressInterest = (ideaId: string) => {
    // In real app, this would send interest to founder
    console.log(`Expressing interest in idea ${ideaId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={investorStats.avatar || "/placeholder.svg"} alt={investorStats.name} />
                <AvatarFallback>
                  {investorStats.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold">Welcome, {investorStats.name}! 💰</h1>
                <p className="text-gray-600">
                  {investorStats.company} • {investorStats.totalInvestments} Investments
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
                  <p className="text-sm font-medium text-gray-600">Portfolio Value</p>
                  <p className="text-3xl font-bold">{investorStats.portfolioValue}</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +12% this quarter
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Deals</p>
                  <p className="text-3xl font-bold">{investorStats.activeDeals}</p>
                  <p className="text-xs text-blue-600 flex items-center mt-1">
                    <Target className="w-3 h-3 mr-1" />2 closing soon
                  </p>
                </div>
                <Building className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Success Rate</p>
                  <p className="text-3xl font-bold">{investorStats.successRate}%</p>
                  <p className="text-xs text-purple-600 flex items-center mt-1">
                    <Star className="w-3 h-3 mr-1" />
                    Above average
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Investments</p>
                  <p className="text-3xl font-bold">{investorStats.totalInvestments}</p>
                  <p className="text-xs text-orange-600 flex items-center mt-1">
                    <Users className="w-3 h-3 mr-1" />
                    18 active
                  </p>
                </div>
                <Users className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="discover">Discover Startups</TabsTrigger>
            <TabsTrigger value="bookmarked">Bookmarked</TabsTrigger>
            <TabsTrigger value="portfolio">My Portfolio</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Discover Startups Tab */}
          <TabsContent value="discover" className="space-y-6">
            {/* Filters */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Search startups, founders, or keywords..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      <SelectItem value="Healthcare">Healthcare</SelectItem>
                      <SelectItem value="FinTech">FinTech</SelectItem>
                      <SelectItem value="EdTech">EdTech</SelectItem>
                      <SelectItem value="CleanTech">CleanTech</SelectItem>
                      <SelectItem value="SaaS">SaaS</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={selectedStage} onValueChange={setSelectedStage}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Stage" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Stages</SelectItem>
                      <SelectItem value="seed">Seed</SelectItem>
                      <SelectItem value="series-a">Series A</SelectItem>
                      <SelectItem value="series-b">Series B</SelectItem>
                      <SelectItem value="growth">Growth</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Countries</SelectItem>
                      <SelectItem value="United States">United States</SelectItem>
                      <SelectItem value="Germany">Germany</SelectItem>
                      <SelectItem value="India">India</SelectItem>
                      <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Startup Ideas Grid */}
            <div className="grid gap-6">
              {filteredIdeas.map((idea) => (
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
                              {idea.stage.replace("-", " ").toUpperCase()}
                            </Badge>
                            <Badge variant="outline">{idea.industry}</Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">Founded by {idea.founder}</p>
                          <p className="text-gray-700 mb-3">{idea.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                            <span className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              {idea.country}
                            </span>
                            <span className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              {idea.teamSize} team members
                            </span>
                            <span className="flex items-center">
                              <Eye className="w-4 h-4 mr-1" />
                              {idea.views} views
                            </span>
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {new Date(idea.submittedDate).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {idea.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right ml-6">
                        <p className="text-sm text-gray-600 mb-1">Seeking</p>
                        <p className="text-lg font-semibold">{idea.fundingGoal}</p>
                        <p className="text-sm text-gray-500">Raised: {idea.raised}</p>
                      </div>
                    </div>

                    {/* Financial Metrics */}
                    <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Valuation</p>
                        <p className="font-semibold">{idea.valuation}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Revenue</p>
                        <p className="font-semibold">{idea.revenue}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Customers</p>
                        <p className="font-semibold">{idea.customers.toLocaleString()}</p>
                      </div>
                    </div>

                    {/* AI Insights */}
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-gray-900 flex items-center">
                          <Zap className="w-4 h-4 mr-2 text-purple-600" />
                          AI Investment Insights
                        </h4>
                        <Badge variant="secondary">VentureAI</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">AI Quality Score</p>
                          <div className="flex items-center space-x-2">
                            <p className={`text-xl font-bold ${getAIScoreColor(idea.aiScore)}`}>{idea.aiScore}/100</p>
                            <Progress value={idea.aiScore} className="flex-1 h-2" />
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Success Prediction</p>
                          <div className="flex items-center space-x-2">
                            <p className={`text-xl font-bold ${getAIScoreColor(idea.successPrediction)}`}>
                              {idea.successPrediction}%
                            </p>
                            <Progress value={idea.successPrediction} className="flex-1 h-2" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleBookmark(idea.id)}
                          className={idea.bookmarked ? "text-red-600 border-red-200" : ""}
                        >
                          <Heart className={`w-4 h-4 mr-2 ${idea.bookmarked ? "fill-current" : ""}`} />
                          {idea.bookmarked ? "Bookmarked" : "Bookmark"}
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Pitch Deck
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                      <Button
                        onClick={() => expressInterest(idea.id)}
                        className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                      >
                        <DollarSign className="w-4 h-4 mr-2" />
                        Express Interest
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Bookmarked Tab */}
          <TabsContent value="bookmarked" className="space-y-6">
            <div className="grid gap-6">
              {filteredIdeas
                .filter((idea) => idea.bookmarked)
                .map((idea) => (
                  <Card key={idea.id} className="venture-card-hover">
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
                            <h3 className="font-semibold">{idea.name}</h3>
                            <p className="text-sm text-gray-600">
                              {idea.founder} • {idea.industry}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStageColor(idea.stage)}>
                            {idea.stage.replace("-", " ").toUpperCase()}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="grid gap-6">
              {myInvestments.map((investment) => (
                <Card key={investment.id} className="venture-card-hover">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold">{investment.name}</h3>
                        <p className="text-gray-600">Founded by {investment.founder}</p>
                      </div>
                      <Badge className={getStageColor(investment.status)}>{investment.status.toUpperCase()}</Badge>
                    </div>

                    <div className="grid grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Investment</p>
                        <p className="font-semibold">{investment.invested}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Equity</p>
                        <p className="font-semibold">{investment.equity}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Current Valuation</p>
                        <p className="font-semibold">{investment.currentValuation}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Last Update</p>
                        <p className="font-semibold">{investment.lastUpdate}</p>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Reports
                      </Button>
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
                  <CardTitle>Investment Performance</CardTitle>
                  <CardDescription>Portfolio growth over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Performance chart would go here</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Industry Distribution</CardTitle>
                  <CardDescription>Your investment portfolio breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Industry pie chart would go here</p>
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
