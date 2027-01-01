"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Upload, FileText, CheckCircle, Clock, Users, DollarSign, Rocket, ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

interface IdeaFormData {
  ideaName: string
  founderName: string
  email: string
  industry: string
  country: string
  shortDescription: string
  longDescription: string
  pitchDeck: File | null
  mvpLink: string
}

export function IdeaSubmissionForm() {
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<IdeaFormData>({
    ideaName: "",
    founderName: "",
    email: "",
    industry: "",
    country: "",
    shortDescription: "",
    longDescription: "",
    pitchDeck: null,
    mvpLink: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  const industries = [
    "Technology",
    "Healthcare",
    "Finance",
    "Education",
    "E-commerce",
    "SaaS",
    "Mobile Apps",
    "AI/ML",
    "Blockchain",
    "IoT",
    "Gaming",
    "Social Media",
    "Marketplace",
    "Food & Beverage",
    "Travel",
    "Real Estate",
    "Energy",
    "Transportation",
    "Entertainment",
    "Other",
  ]

  const countries = [
    "United States",
    "Canada",
    "United Kingdom",
    "Germany",
    "France",
    "India",
    "China",
    "Japan",
    "Australia",
    "Brazil",
    "Mexico",
    "South Korea",
    "Singapore",
    "Netherlands",
    "Sweden",
    "Israel",
    "Switzerland",
    "Spain",
    "Italy",
    "Other",
  ]

  const handleInputChange = (field: keyof IdeaFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (file: File) => {
    setFormData((prev) => ({ ...prev, pitchDeck: file }))
  }

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)

    toast({
      title: "Idea Submitted Successfully! 🎉",
      description: "Your startup idea has been submitted for review. You'll receive feedback within 48 hours.",
    })
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.ideaName && formData.founderName && formData.email
      case 2:
        return formData.industry && formData.country
      case 3:
        return formData.shortDescription && formData.longDescription
      case 4:
        return true // Optional step
      default:
        return false
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>

            <h1 className="text-4xl font-bold mb-4">Congratulations! 🎉</h1>
            <p className="text-xl text-gray-600 mb-8">
              Your startup idea &quot;{formData.ideaName}&quot; has been successfully submitted to VentureVerse!
            </p>

            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">What happens next?</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Clock className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">Under Review (24-48 hours)</p>
                      <p className="text-sm text-gray-600">Our team will review your submission</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-purple-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">Mentor Feedback</p>
                      <p className="text-sm text-gray-600">Get expert suggestions to improve your pitch</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">Investor Ready</p>
                      <p className="text-sm text-gray-600">Connect with interested investors</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard/founder">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600">
                  <Rocket className="w-5 h-5 mr-2" />
                  Go to Dashboard
                </Button>
              </Link>
              <Link href="/submit-idea">
                <Button size="lg" variant="outline">
                  Submit Another Idea
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
            <h1 className="text-4xl font-bold mb-4">Share Your Startup Idea with the World</h1>
            <p className="text-xl text-gray-600">Tell us about your vision and connect with mentors and investors</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">
                Step {currentStep} of {totalSteps}
              </span>
              <span className="text-sm font-medium text-gray-600">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                {currentStep === 1 && "Basic Information"}
                {currentStep === 2 && "Industry & Location"}
                {currentStep === 3 && "Describe Your Idea"}
                {currentStep === 4 && "Additional Materials"}
              </CardTitle>
              <CardDescription>
                {currentStep === 1 && "Let's start with some basic details about you and your startup"}
                {currentStep === 2 && "Help us categorize your startup for better matching"}
                {currentStep === 3 && "Tell us about your startup idea in detail"}
                {currentStep === 4 && "Upload your pitch deck and any additional materials (optional)"}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Step 1: Basic Information */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="ideaName">Startup/Idea Name *</Label>
                    <Input
                      id="ideaName"
                      placeholder="e.g., EcoSmart Solutions"
                      value={formData.ideaName}
                      onChange={(e) => handleInputChange("ideaName", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="founderName">Your Full Name *</Label>
                    <Input
                      id="founderName"
                      placeholder="e.g., John Smith"
                      value={formData.founderName}
                      onChange={(e) => handleInputChange("founderName", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Industry & Location */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="industry">Industry Category *</Label>
                    <Select value={formData.industry} onValueChange={(value) => handleInputChange("industry", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {industries.map((industry) => (
                          <SelectItem key={industry} value={industry}>
                            {industry}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="country">Country *</Label>
                    <Select value={formData.country} onValueChange={(value) => handleInputChange("country", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your country" />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((country) => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Step 3: Describe Your Idea */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="shortDescription">Short Description (Elevator Pitch) *</Label>
                    <Textarea
                      id="shortDescription"
                      placeholder="Describe your startup in 1-2 sentences (max 200 characters)"
                      maxLength={200}
                      value={formData.shortDescription}
                      onChange={(e) => handleInputChange("shortDescription", e.target.value)}
                      className="h-20"
                    />
                    <p className="text-sm text-gray-500 mt-1">{formData.shortDescription.length}/200 characters</p>
                  </div>

                  <div>
                    <Label htmlFor="longDescription">Detailed Description *</Label>
                    <Textarea
                      id="longDescription"
                      placeholder="Provide a detailed description of your startup idea, including the problem you're solving, your solution, target market, and business model..."
                      value={formData.longDescription}
                      onChange={(e) => handleInputChange("longDescription", e.target.value)}
                      className="h-40"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Additional Materials */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="pitchDeck">Pitch Deck (Optional)</Label>
                   <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />

                      <p className="text-gray-600 mb-2">Drag and drop your pitch deck here, or click to browse</p>

                      <p className="text-sm text-gray-500 mb-4"> Supported formats: PDF, PPT, PPTX (Max 10MB) </p>

                      <input
                        id="pitchDeck"
                        type="file"
                        accept=".pdf,.ppt,.pptx"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) handleFileUpload(file)
                        }}
                      />

                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => document.getElementById("pitchDeck")?.click()}
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Choose File
                      </Button>

                      {formData.pitchDeck && (
                        <Badge className="mt-2" variant="secondary">
                          {formData.pitchDeck.name}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="mvpLink">MVP/Product Link (Optional)</Label>
                    <Input
                      id="mvpLink"
                      placeholder="https://your-mvp-or-demo.com"
                      value={formData.mvpLink}
                      onChange={(e) => handleInputChange("mvpLink", e.target.value)}
                    />
                    <p className="text-sm text-gray-500 mt-1">Link to your MVP, demo, or prototype if available</p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>

                {currentStep < totalSteps ? (
                  <Button
                    onClick={handleNext}
                    disabled={!isStepValid()}
                    className="bg-gradient-to-r from-blue-600 to-purple-600"
                  >
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-blue-600 to-purple-600"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Rocket className="w-4 h-4 mr-2" />
                        Submit Idea
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
