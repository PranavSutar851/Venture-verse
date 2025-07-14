"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, MapPin, Globe, TrendingUp, DollarSign, Building, Eye, Star, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface StartupPin {
  id: string
  name: string
  founder: string
  founderAvatar: string
  country: string
  city: string
  industry: string
  stage: string
  fundingRaised: string
  description: string
  coordinates: { lat: number; lng: number }
  status: "active" | "funded" | "featured"
}

export function GlobalStartupMap() {
  const [selectedCountry, setSelectedCountry] = useState("All Countries")
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries")
  const [selectedStage, setSelectedStage] = useState("All Stages")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPin, setSelectedPin] = useState<StartupPin | null>(null)

  // Mock startup data with global distribution
  const startupPins: StartupPin[] = [
    {
      id: "1",
      name: "HealthTrack Pro",
      founder: "Dr. Sarah Chen",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      country: "United States",
      city: "San Francisco",
      industry: "Healthcare",
      stage: "Series A",
      fundingRaised: "$2.5M",
      description: "AI-powered health monitoring platform",
      coordinates: { lat: 37.7749, lng: -122.4194 },
      status: "funded",
    },
    {
      id: "2",
      name: "EcoSmart Solutions",
      founder: "James Wilson",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      country: "Germany",
      city: "Berlin",
      industry: "CleanTech",
      stage: "Seed",
      fundingRaised: "$800K",
      description: "Smart energy management for homes",
      coordinates: { lat: 52.52, lng: 13.405 },
      status: "active",
    },
    {
      id: "3",
      name: "EduConnect",
      founder: "Priya Patel",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      country: "India",
      city: "Bangalore",
      industry: "EdTech",
      stage: "Seed",
      fundingRaised: "$300K",
      description: "Virtual classroom with AI tutoring",
      coordinates: { lat: 12.9716, lng: 77.5946 },
      status: "featured",
    },
    {
      id: "4",
      name: "FinFlow",
      founder: "Alex Thompson",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      country: "United Kingdom",
      city: "London",
      industry: "FinTech",
      stage: "Series A",
      fundingRaised: "$1.5M",
      description: "Automated financial planning for SMBs",
      coordinates: { lat: 51.5074, lng: -0.1278 },
      status: "funded",
    },
    {
      id: "5",
      name: "AgriTech Pro",
      founder: "Carlos Rodriguez",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      country: "Brazil",
      city: "São Paulo",
      industry: "AgTech",
      stage: "Seed",
      fundingRaised: "$500K",
      description: "Precision agriculture with IoT sensors",
      coordinates: { lat: -23.5505, lng: -46.6333 },
      status: "active",
    },
    {
      id: "6",
      name: "MedAI Solutions",
      founder: "Dr. Yuki Tanaka",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      country: "Japan",
      city: "Tokyo",
      industry: "Healthcare",
      stage: "Series B",
      fundingRaised: "$5M",
      description: "AI-powered medical diagnosis platform",
      coordinates: { lat: 35.6762, lng: 139.6503 },
      status: "funded",
    },
    {
      id: "7",
      name: "GreenTransport",
      founder: "Emma Larsson",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      country: "Sweden",
      city: "Stockholm",
      industry: "Transportation",
      stage: "Series A",
      fundingRaised: "$3M",
      description: "Electric vehicle sharing platform",
      coordinates: { lat: 59.3293, lng: 18.0686 },
      status: "featured",
    },
    {
      id: "8",
      name: "CyberShield",
      founder: "David Kim",
      founderAvatar: "/placeholder.svg?height=32&width=32",
      country: "South Korea",
      city: "Seoul",
      industry: "Cybersecurity",
      stage: "Seed",
      fundingRaised: "$750K",
      description: "AI-powered cybersecurity for SMBs",
      coordinates: { lat: 37.5665, lng: 126.978 },
      status: "active",
    },
  ]

  const globalStats = {
    totalStartups: startupPins.length,
    totalCountries: [...new Set(startupPins.map((pin) => pin.country))].length,
    totalFunding: "$14.35M",
    successRate: "78%",
  }

  const filteredPins = startupPins.filter((pin) => {
    const matchesSearch =
      pin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pin.founder.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pin.city.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCountry = selectedCountry === "All Countries" || pin.country === selectedCountry
    const matchesIndustry = selectedIndustry === "All Industries" || pin.industry === selectedIndustry
    const matchesStage = selectedStage === "All Stages" || pin.stage === selectedStage

    return matchesSearch && matchesCountry && matchesIndustry && matchesStage
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "funded":
        return "bg-green-100 text-green-800"
      case "featured":
        return "bg-purple-100 text-purple-800"
      case "active":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "funded":
        return "💰"
      case "featured":
        return "⭐"
      case "active":
        return "🚀"
      default:
        return "📍"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
              <h1 className="text-4xl font-bold mb-2">Global Startup Map 🌍</h1>
              <p className="text-xl text-gray-600">Discover innovative startups from around the world</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Global Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Startups</p>
                  <p className="text-3xl font-bold">{globalStats.totalStartups}</p>
                </div>
                <Building className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Countries</p>
                  <p className="text-3xl font-bold">{globalStats.totalCountries}</p>
                </div>
                <Globe className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Funding</p>
                  <p className="text-3xl font-bold">{globalStats.totalFunding}</p>
                </div>
                <DollarSign className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="venture-card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Success Rate</p>
                  <p className="text-3xl font-bold">{globalStats.successRate}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search startups, founders, or cities..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Countries">All Countries</SelectItem>
                  {[...new Set(startupPins.map((pin) => pin.country))].map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Industries">All Industries</SelectItem>
                  {[...new Set(startupPins.map((pin) => pin.industry))].map((industry) => (
                    <SelectItem key={industry} value={industry}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedStage} onValueChange={setSelectedStage}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Stages">All Stages</SelectItem>
                  {[...new Set(startupPins.map((pin) => pin.stage))].map((stage) => (
                    <SelectItem key={stage} value={stage}>
                      {stage}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map Placeholder */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Interactive World Map</CardTitle>
                <CardDescription>Click on pins to explore startups around the globe</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center relative overflow-hidden">
                  {/* Map Background */}
                  <div className="absolute inset-0 opacity-20">
                    <svg viewBox="0 0 1000 500" className="w-full h-full">
                      {/* Simplified world map outline */}
                      <path
                        d="M150,200 Q200,150 300,180 Q400,160 500,200 Q600,180 700,220 Q800,200 850,240"
                        stroke="#3B82F6"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  </div>

                  {/* Startup Pins */}
                  {filteredPins.map((pin) => (
                    <div
                      key={pin.id}
                      className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform"
                      style={{
                        left: `${((pin.coordinates.lng + 180) / 360) * 100}%`,
                        top: `${((90 - pin.coordinates.lat) / 180) * 100}%`,
                      }}
                      onClick={() => setSelectedPin(pin)}
                    >
                      <div className="relative">
                        <div
                          className={`w-4 h-4 rounded-full ${
                            pin.status === "funded"
                              ? "bg-green-500"
                              : pin.status === "featured"
                                ? "bg-purple-500"
                                : "bg-blue-500"
                          } border-2 border-white shadow-lg`}
                        ></div>
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap">
                          {pin.name} - {pin.city}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Map Legend */}
                  <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg">
                    <h4 className="font-semibold text-sm mb-2">Legend</h4>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span>Funded</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                        <span>Featured</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span>Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Startup Details Sidebar */}
          <div>
            {selectedPin ? (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{selectedPin.name}</CardTitle>
                    <Badge className={getStatusColor(selectedPin.status)}>
                      {getStatusIcon(selectedPin.status)} {selectedPin.status.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={selectedPin.founderAvatar || "/placeholder.svg"} alt={selectedPin.founder} />
                      <AvatarFallback>
                        {selectedPin.founder
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{selectedPin.founder}</p>
                      <p className="text-sm text-gray-600">Founder</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-gray-700">{selectedPin.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Location</p>
                      <p className="font-semibold flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {selectedPin.city}, {selectedPin.country}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600">Industry</p>
                      <p className="font-semibold">{selectedPin.industry}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Stage</p>
                      <p className="font-semibold">{selectedPin.stage}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Funding</p>
                      <p className="font-semibold">{selectedPin.fundingRaised}</p>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button size="sm" className="flex-1">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button size="sm" variant="outline">
                      <Star className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Explore Global Startups</h3>
                  <p className="text-gray-600">
                    Click on any pin on the map to learn more about startups from around the world
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Startup List */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>All Startups ({filteredPins.length})</CardTitle>
              <CardDescription>Browse all startups in list format</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredPins.map((pin) => (
                  <div
                    key={pin.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => setSelectedPin(pin)}
                  >
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={pin.founderAvatar || "/placeholder.svg"} alt={pin.founder} />
                        <AvatarFallback>
                          {pin.founder
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold">{pin.name}</h4>
                        <p className="text-sm text-gray-600">
                          {pin.founder} • {pin.city}, {pin.country}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge variant="outline">{pin.industry}</Badge>
                      <Badge className={getStatusColor(pin.status)}>{pin.status.toUpperCase()}</Badge>
                      <span className="font-semibold">{pin.fundingRaised}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
