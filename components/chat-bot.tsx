"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  MessageCircle,
  X,
  Send,
  Bot,
  DollarSign,
  TrendingUp,
  Target,
  Brain,
  Sparkles,
  BarChart3,
  Zap,
} from "lucide-react"


interface IdeaAnalysis {
  score: number
  strengths: string[]
  weaknesses: string[]
  marketPotential: number
  competitiveAdvantage: number
  fundingReadiness: number
  recommendations: string[]
}

interface PredictionData {
  successRate: number
  timeToFunding: string
  expectedFunding: string
  keyFactors: string[]
}

interface MarketInsights {
  marketSize: string
  growthRate: string
  topTrends: string[]
  keyPlayers: string[]
  opportunities: string[]
}

type ChatMessageData =
  | IdeaAnalysis
  | PredictionData
  | MarketInsights
  | Record<string, unknown>

interface Message {
  id: string
  content: string
  sender: "user" | "bot"
  timestamp: Date
  type?: "text" | "insight" | "prediction" | "analysis"
  data?: ChatMessageData
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hi! I'm Vera, your VentureVerse startup assistant! 🚀 I'm currently running in demo mode. I can help you explorestartup ideas, structure your pitch, and understand what makes a business idea worth investigating. What are you working on today?",
      sender: "bot",
      timestamp: new Date(),
      type: "text",
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const quickActions = [
    { icon: Brain, text: "Analyze my idea", action: "analyze-idea", color: "bg-purple-100 text-purple-700" },
    { icon: TrendingUp, text: "Market insights", action: "market-insights", color: "bg-green-100 text-green-700" },
    { icon: Target, text: "Success prediction", action: "predict-success", color: "bg-blue-100 text-blue-700" },
    { icon: Sparkles, text: "Improve pitch", action: "improve-pitch", color: "bg-yellow-100 text-yellow-700" },
    { icon: DollarSign, text: "Funding advice", action: "funding-advice", color: "bg-red-100 text-red-700" },
    {
      icon: BarChart3,
      text: "Competitor analysis",
      action: "competitor-analysis",
      color: "bg-indigo-100 text-indigo-700",
    },
  ]

  // Mock data for AI analysis
  const mockIdeaAnalysis: IdeaAnalysis = {
    score: 85,
    strengths: [
      "Strong market demand in healthcare sector",
      "Innovative use of AI technology",
      "Experienced team with domain expertise",
      "Clear revenue model",
    ],
    weaknesses: [
      "High competition from established players",
      "Regulatory compliance challenges",
      "High customer acquisition costs",
    ],
    marketPotential: 92,
    competitiveAdvantage: 78,
    fundingReadiness: 85,
    recommendations: [
      "Focus on regulatory compliance strategy",
      "Develop partnerships with healthcare providers",
      "Create a detailed go-to-market plan",
      "Prepare comprehensive financial projections",
    ],
  }

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate AI processing time
    setTimeout(() => {
      const botResponse = getBotResponse(inputMessage)
      setMessages((prev) => [...prev, botResponse])
      setIsTyping(false)
    }, 1500)
  }

  const getBotResponse = (message: string): Message => {
    const lowerMessage = message.toLowerCase()

    if (lowerMessage.includes("analyze") || lowerMessage.includes("analysis")) {
      return {
        id: (Date.now() + 1).toString(),
        content: "I've analyzed your startup idea using advanced AI algorithms. Here's a comprehensive breakdown:",
        sender: "bot",
        timestamp: new Date(),
        type: "analysis",
        data: mockIdeaAnalysis,
      }
    } else if (lowerMessage.includes("predict") || lowerMessage.includes("success")) {
      return {
        id: (Date.now() + 1).toString(),
        content: "Based on market data and similar startups, here's my success prediction for your idea:",
        sender: "bot",
        timestamp: new Date(),
        type: "prediction",
        data: {
          successRate: 78,
          timeToFunding: "6-9 months",
          expectedFunding: "$250K - $500K",
          keyFactors: [
            "Strong team composition",
            "Market timing is favorable",
            "Technology differentiation",
            "Clear monetization strategy",
          ],
        },
      }
    } else if (lowerMessage.includes("market") || lowerMessage.includes("insight")) {
      return {
        id: (Date.now() + 1).toString(),
        content: "Here are the latest market insights for your industry:",
        sender: "bot",
        timestamp: new Date(),
        type: "insight",
        data: {
          marketSize: "$45.2B",
          growthRate: "23.5% CAGR",
          topTrends: [
            "AI integration in healthcare",
            "Remote patient monitoring",
            "Personalized medicine",
            "Telemedicine adoption",
          ],
          keyPlayers: ["Teladoc", "Amwell", "Doxy.me"],
          opportunities: ["Underserved rural markets", "Elderly care solutions", "Mental health platforms"],
        },
      }
    } else if (lowerMessage.includes("pitch") || lowerMessage.includes("improve")) {
      return {
        id: (Date.now() + 1).toString(),
        content: "I've analyzed your pitch and here are my AI-powered recommendations to make it investor-ready:",
        sender: "bot",
        timestamp: new Date(),
        type: "text",
        data: {
          improvements: [
            "Strengthen your value proposition with specific metrics",
            "Add more details about your go-to-market strategy",
            "Include competitive analysis and differentiation",
            "Provide clearer financial projections",
            "Add customer testimonials or case studies",
          ],
        },
      }
    } else if (lowerMessage.includes("funding") || lowerMessage.includes("investor")) {
      return {
        id: (Date.now() + 1).toString(),
        content: "Based on your startup profile, here's my funding strategy recommendation:",
        sender: "bot",
        timestamp: new Date(),
        type: "text",
        data: {
          fundingStage: "Seed Round",
          recommendedAmount: "$250K - $500K",
          bestInvestorTypes: ["Angel investors", "Healthcare VCs", "Tech accelerators"],
          timeline: "3-6 months",
          keyMetrics: ["User acquisition cost", "Monthly recurring revenue", "Customer lifetime value"],
        },
      }
    } else {
      return {
        id: (Date.now() + 1).toString(),
        content:
          "I'm here to help with AI-powered insights about your startup! I can analyze ideas, predict success rates, provide market insights, improve pitches, and offer funding advice. What would you like to explore? 🤖✨",
        sender: "bot",
        timestamp: new Date(),
        type: "text",
      }
    }
  }

  const handleQuickAction = (action: string) => {
    const actionMessages = {
      "analyze-idea":
        "Let me analyze your startup idea using AI! Please tell me about your idea - what problem does it solve and what's your solution?",
      "market-insights":
        "I'll provide market insights for your industry. Which sector is your startup in? (e.g., Healthcare, FinTech, EdTech, etc.)",
      "predict-success":
        "I can predict your startup's success probability! Share your idea details and I'll run it through my AI models.",
      "improve-pitch":
        "I'll help optimize your pitch deck! What specific area would you like to improve? (Problem statement, solution, market size, business model, etc.)",
      "funding-advice":
        "I'll provide personalized funding advice! What stage is your startup at and how much funding are you looking for?",
      "competitor-analysis":
        "I'll analyze your competitive landscape! Tell me about your startup and I'll identify key competitors and opportunities.",
    }

    const botMessage: Message = {
      id: Date.now().toString(),
      content: actionMessages[action as keyof typeof actionMessages] || "How can I help you with that?",
      sender: "bot",
      timestamp: new Date(),
      type: "text",
    }

    setMessages((prev) => [...prev, botMessage])
  }

  const renderMessageContent = (message: Message) => {
    if (message.type === "analysis" && message.data) {
      const analysis = message.data as IdeaAnalysis
      return (
        <div className="space-y-4">
          <p className="text-sm">{message.content}</p>

          {/* Overall Score */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold">Overall AI Score</span>
              <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">{analysis.score}/100</Badge>
            </div>
            <Progress value={analysis.score} className="h-2" />
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <div className="text-center p-2 bg-green-50 rounded">
              <p className="text-xs text-gray-600">Market Potential</p>
              <p className="font-bold text-green-600">{analysis.marketPotential}%</p>
            </div>
            <div className="text-center p-2 bg-blue-50 rounded">
              <p className="text-xs text-gray-600">Competitive Edge</p>
              <p className="font-bold text-blue-600">{analysis.competitiveAdvantage}%</p>
            </div>
            <div className="text-center p-2 bg-purple-50 rounded">
              <p className="text-xs text-gray-600">Funding Ready</p>
              <p className="font-bold text-purple-600">{analysis.fundingReadiness}%</p>
            </div>
          </div>

          {/* Strengths */}
          <div>
            <h4 className="font-semibold text-green-700 mb-2">✅ Strengths</h4>
            <ul className="text-xs space-y-1">
              {analysis.strengths.map((strength, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 mr-1">•</span>
                  {strength}
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div>
            <h4 className="font-semibold text-red-700 mb-2">⚠️ Areas for Improvement</h4>
            <ul className="text-xs space-y-1">
              {analysis.weaknesses.map((weakness, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-red-500 mr-1">•</span>
                  {weakness}
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendations */}
          <div>
            <h4 className="font-semibold text-blue-700 mb-2">💡 AI Recommendations</h4>
            <ul className="text-xs space-y-1">
              {analysis.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-500 mr-1">•</span>
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )
    }

    if (message.type === "prediction" && message.data) {
      const prediction = message.data as PredictionData
      return (
        <div className="space-y-4">
          <p className="text-sm">{message.content}</p>

          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold">Success Probability</span>
              <Badge className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
                {prediction.successRate}%
              </Badge>
            </div>
            <Progress value={prediction.successRate} className="h-2 mb-3" />

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-gray-600">Time to Funding</p>
                <p className="font-semibold">{prediction.timeToFunding}</p>
              </div>
              <div>
                <p className="text-gray-600">Expected Range</p>
                <p className="font-semibold">{prediction.expectedFunding}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-blue-700 mb-2">🎯 Key Success Factors</h4>
            <ul className="text-xs space-y-1">
              {prediction.keyFactors.map((factor: string, index: number) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-500 mr-1">•</span>
                  {factor}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )
    }

    if (message.type === "insight" && message.data) {
      const insights = message.data as MarketInsights
      return (
        <div className="space-y-4">
          <p className="text-sm">{message.content}</p>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg">
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <p className="text-xs text-gray-600">Market Size</p>
                <p className="font-bold text-lg">{insights.marketSize}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Growth Rate</p>
                <p className="font-bold text-lg text-green-600">{insights.growthRate}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-purple-700 mb-2">📈 Top Trends</h4>
            <ul className="text-xs space-y-1">
              {insights.topTrends.map((trend: string, index: number) => (
                <li key={index} className="flex items-start">
                  <span className="text-purple-500 mr-1">•</span>
                  {trend}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-orange-700 mb-2">🚀 Opportunities</h4>
            <ul className="text-xs space-y-1">
              {insights.opportunities.map((opp: string, index: number) => (
                <li key={index} className="flex items-start">
                  <span className="text-orange-500 mr-1">•</span>
                  {opp}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )
    }

    return <p className="text-sm">{message.content}</p>
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg z-50 venture-pulse"
        size="icon"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    )
  }

  return (
    <Card className="fixed bottom-6 right-6 w-96 h-[600px] shadow-2xl z-50 flex flex-col">
      <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-sm">Vera AI</CardTitle>
              <p className="text-xs opacity-90">VentureVerse AI Assistant</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="text-white hover:bg-white/20 h-8 w-8"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] p-3 rounded-lg ${
                    message.sender === "user"
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  {renderMessageContent(message)}
                  <p className="text-xs opacity-70 mt-2">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Quick Actions */}
        <div className="p-4 border-t bg-gray-50">
          <p className="text-xs text-gray-500 mb-3 font-medium">AI-Powered Quick Actions:</p>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleQuickAction(action.action)}
                className={`text-xs p-2 h-auto flex flex-col items-center space-y-1 ${action.color} border-0`}
              >
                <action.icon className="w-4 h-4" />
                <span className="text-center leading-tight">{action.text}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Message Input */}
        <div className="p-4 border-t">
          <div className="flex space-x-2">
            <Input
              placeholder="Ask Vera about your startup..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1"
              disabled={isTyping}
            />
            <Button
              onClick={handleSendMessage}
              size="icon"
              disabled={isTyping || !inputMessage.trim()}
              className="bg-gradient-to-r from-blue-600 to-purple-600"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            <Zap className="w-3 h-3 inline mr-1" />
            Powered by VentureAI - Startup Assistant (Demo Mode)
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
