"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Rocket, Globe, Users, TrendingUp, Star, Lightbulb, DollarSign, Target } from "lucide-react"
import Link from "next/link"
import { ChatBot } from "@/components/chat-bot"
import Image from"next/image"

export function LandingPage() {
  const [email, setEmail] = useState("")

  const stats = [
    { label: "Ideas Submitted", value: "3,456+", icon: Lightbulb },
    { label: "Investors Onboard", value: "215+", icon: Users },
    { label: "Funded Projects", value: "142", icon: DollarSign },
    { label: "Countries", value: "45+", icon: Globe },
  ]

  const features = [
    {
      icon: Rocket,
      title: "Submit Your Idea",
      description: "Share your startup vision with our global community of investors and mentors",
    },
    {
      icon: Users,
      title: "Expert Mentorship",
      description: "Get personalized feedback from industry experts to refine your pitch",
    },
    {
      icon: DollarSign,
      title: "Find Funding",
      description: "Connect with investors ready to fund promising startups worldwide",
    },
    {
      icon: TrendingUp,
      title: "Track Progress",
      description: "Monitor your startup journey with our gamified progress system",
    },
  ]

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Founder, TechFlow",
      content: "VentureVerse helped me connect with the right investors. Within 3 months, I secured $500K in funding!",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
    },
    {
      name: "Marcus Rodriguez",
      role: "Angel Investor",
      content:
        "The quality of startups on VentureVerse is exceptional. I've invested in 5 companies through the platform.",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
    },
    {
      name: "Priya Patel",
      role: "Founder, EcoSmart",
      content: "The mentorship program transformed my pitch. The feedback was invaluable for my startup's success.",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold venture-text-gradient">VentureVerse</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">
                Features
              </Link>
              <Link href="#how-it-works" className="text-gray-600 hover:text-blue-600 transition-colors">
                How It Works
              </Link>
              <Link href="/map" className="text-gray-600 hover:text-blue-600 transition-colors">
                Global Map
              </Link>
              <Link href="/startup-of-month" className="text-gray-600 hover:text-blue-600 transition-colors">
                Success Stories
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <Link href="/auth/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/auth/signup">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-6 bg-blue-100 text-blue-700 hover:bg-blue-200">
              🌟 Join 3,456+ Entrepreneurs Worldwide
            </Badge>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Fueling Global Dreams, <span className="venture-text-gradient">One Idea at a Time</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Connect with investors, get expert mentorship, and turn your startup idea into a funded reality. Join the
              world&apos;s most supportive entrepreneurship community.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/submit-idea">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-6"
                >
                  <Rocket className="w-5 h-5 mr-2" />
                  Submit Your Idea
                </Button>
              </Link>
              <Link href="/dashboard/investor">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
                  <DollarSign className="w-5 h-5 mr-2" />
                  Browse Funded Startups
                </Button>
              </Link>
              <Link href="/dashboard/investor">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
                  <Target className="w-5 h-5 mr-2" />
                  Find Investors
                </Button>
              </Link>
            </div>

            {/* Hero Animation/Illustration Placeholder */}
            <div className="relative">
              <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center venture-float">
                <div className="text-center">
                  <Globe className="w-24 h-24 text-blue-600 mx-auto mb-4 venture-pulse" />
                  <p className="text-gray-600">Global Startup Ecosystem</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How VentureVerse Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">From idea to funding in three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Submit Your Idea</h3>
              <p className="text-gray-600">
                Share your startup concept, upload your pitch deck, and tell us about your vision
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Get Expert Feedback</h3>
              <p className="text-gray-600">
                Receive personalized mentorship and suggestions to improve your pitch and business model
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-600 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Connect & Fund</h3>
              <p className="text-gray-600">
                Match with interested investors and secure funding for your startup journey
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose VentureVerse?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to turn your startup idea into a successful business
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="venture-card-hover border-0 shadow-lg">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-gray-600">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from entrepreneurs who turned their dreams into reality
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="venture-card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6">&quot;{testimonial.content}&quot;</p>
                  <div className="flex items-center">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full mr-4 object-cover"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Launch Your Startup?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of entrepreneurs who have already started their journey with VentureVerse
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/submit-idea">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6">
                <Rocket className="w-5 h-5 mr-2" />
                Submit Your Idea Now
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-6 bg-transparent"
              >
                Create Free Account
              </Button>
            </Link>
          </div>

          {/* Newsletter Signup */}
          <div className="max-w-md mx-auto">
            <p className="mb-4">Get startup tips and funding opportunities delivered to your inbox</p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
              />
              <Button className="bg-white text-blue-600 hover:bg-gray-100">Subscribe</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">VentureVerse</span>
              </div>
              <p className="text-gray-400 mb-4">
                Fueling global dreams, one idea at a time. Connect, grow, and succeed with the world&apos;s entrepreneurship
                community.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/submit-idea" className="hover:text-white transition-colors">
                    Submit Idea
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/founder" className="hover:text-white transition-colors">
                    Founder Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/investor" className="hover:text-white transition-colors">
                    Investor Portal
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/mentor" className="hover:text-white transition-colors">
                    Mentor Panel
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/map" className="hover:text-white transition-colors">
                    Global Map
                  </Link>
                </li>
                <li>
                  <Link href="/startup-of-month" className="hover:text-white transition-colors">
                    Success Stories
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Pitch Templates
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Market Research
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">© 2024 VentureVerse. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                English
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                Español
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                Français
              </Button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chat Bot */}
      <ChatBot />
    </div>
  )
}
