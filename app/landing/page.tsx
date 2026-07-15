"use client"

import { useState } from "react"
import { ArrowRight, Shield, Zap, Eye, Star, Play, CheckCircle, Users, Award, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import AuthGuard from "@/components/auth-guard"

export default function LandingPage() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const features = [
    {
      icon: <Eye className="h-6 w-6" />,
      title: "Photorealistic 3D Twins",
      description: "Advanced AI creates pixel-perfect 3D models from simple photos with 99.7% accuracy",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Blockchain Security",
      description: "Military-grade encryption with immutable blockchain verification for complete trust",
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Instant Analysis",
      description: "Get comprehensive authentication results in under 30 seconds with AI precision",
    },
  ]

  const stats = [
    { icon: <Users className="h-8 w-8" />, value: "50K+", label: "Professionals Trust Us" },
    { icon: <Award className="h-8 w-8" />, value: "99.7%", label: "Authentication Accuracy" },
    { icon: <TrendingUp className="h-8 w-8" />, value: "2M+", label: "Items Authenticated" },
  ]

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Senior Jewelry Appraiser",
      company: "Christie's Auction House",
      content:
        "JewelAuth AI has revolutionized our authentication process. The 3D twins are incredibly accurate and have helped us identify counterfeits that would have otherwise gone undetected.",
      rating: 5,
      avatar: "/placeholder-uwt5q.png",
    },
    {
      name: "Marcus Rodriguez",
      role: "Insurance Specialist",
      company: "Lloyd's of London",
      content:
        "The blockchain verification gives our clients complete confidence in their valuations. We've reduced claim disputes by 85% since implementing JewelAuth AI.",
      rating: 5,
      avatar: "/professional-man-insurance.png",
    },
    {
      name: "Elena Volkov",
      role: "Luxury Retailer",
      company: "Tiffany & Co.",
      content:
        "Our customers love seeing the 3D models. It's become a key part of our sales process and has increased customer confidence in our authenticity guarantees.",
      rating: 5,
      avatar: "/professional-woman-retailer.png",
    },
  ]

  const useCases = [
    {
      title: "Jewelry Appraisers",
      description: "Professional authentication with detailed 3D analysis and certification",
      benefits: ["Instant verification", "Detailed reports", "Blockchain certificates"],
    },
    {
      title: "Insurance Companies",
      description: "Reduce fraud and streamline claims with tamper-proof documentation",
      benefits: ["Fraud detection", "Digital records", "Automated processing"],
    },
    {
      title: "Luxury Retailers",
      description: "Build customer trust with transparent authentication processes",
      benefits: ["Customer confidence", "Brand protection", "Sales enhancement"],
    },
  ]

  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        {/* Navigation */}
        <nav className="border-b bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">JewelAuth AI</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">3D Twin Authentication</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Link href="/auth/login">
                  <Button variant="ghost" className="font-medium">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button className="font-medium">Get Started</Button>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
          <div className="container mx-auto text-center">
            <Badge className="mb-6 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-700">
              <Shield className="h-3 w-3 mr-2" />
              Trusted by 50,000+ Professionals
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Authenticate Jewelry with
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}
                AI Precision
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
              Transform photos into photorealistic 3D twins. Verify authenticity with blockchain security. Get instant
              results with 99.7% accuracy that professionals trust worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link href="/auth/signup">
                <Button size="lg" className="text-lg px-8 py-6 font-semibold">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 bg-white/50 backdrop-blur-sm font-semibold"
                onClick={() => setIsVideoPlaying(true)}
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                    <div className="text-blue-600 dark:text-blue-400 mb-3 flex justify-center">{stat.icon}</div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</div>
                    <div className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Hero Visual */}
            <div className="relative max-w-5xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl">
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <Shield className="h-20 w-20 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                    <p className="text-xl font-semibold text-gray-700 dark:text-gray-300">3D Twin Visualization</p>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">Interactive 3D Model Preview</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Why Industry Leaders Choose JewelAuth AI
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Cutting-edge technology meets uncompromising security for professional jewelry authentication
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center text-white">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Built for Professionals</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">Tailored solutions for every industry need</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {useCases.map((useCase, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{useCase.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">{useCase.description}</p>
                    <ul className="space-y-2">
                      {useCase.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">How It Works</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">Simple process, professional results</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: "1",
                  title: "Upload Photos",
                  desc: "Take or upload high-quality photos of your jewelry piece from multiple angles",
                },
                {
                  step: "2",
                  title: "AI Analysis",
                  desc: "Our advanced AI analyzes structure, materials, craftsmanship, and authenticity markers",
                },
                {
                  step: "3",
                  title: "3D Generation",
                  desc: "Creates photorealistic 3D twin with precise measurements and material properties",
                },
                {
                  step: "4",
                  title: "Authentication",
                  desc: "Compares against database and provides detailed authenticity score with blockchain proof",
                },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Trusted by Industry Leaders</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">See what professionals are saying</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-6 italic leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center">
                      <img
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4"
                      />
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500">{testimonial.company}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-purple-600">
          <div className="container mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Authentication Process?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who trust JewelAuth AI for their authentication needs. Start your free
              trial today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6 font-semibold">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6 bg-white/10 border-white/30 text-white hover:bg-white/20 font-semibold"
                >
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t bg-gray-50 dark:bg-gray-800 py-12 px-4">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white">JewelAuth AI</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  Advanced 3D twin authentication for jewelry professionals worldwide.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Product</h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li>
                    <Link href="/features" className="hover:text-gray-900 dark:hover:text-white">
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link href="/pricing" className="hover:text-gray-900 dark:hover:text-white">
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link href="/security" className="hover:text-gray-900 dark:hover:text-white">
                      Security
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li>
                    <Link href="/help" className="hover:text-gray-900 dark:hover:text-white">
                      Help Center
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-gray-900 dark:hover:text-white">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link href="/docs" className="hover:text-gray-900 dark:hover:text-white">
                      Documentation
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li>
                    <Link href="/about" className="hover:text-gray-900 dark:hover:text-white">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy" className="hover:text-gray-900 dark:hover:text-white">
                      Privacy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="hover:text-gray-900 dark:hover:text-white">
                      Terms
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600 dark:text-gray-400">
              <p>&copy; 2024 JewelAuth AI. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </AuthGuard>
  )
}
