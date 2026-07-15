"use client"

import { useState } from "react"
import { HelpCircle, Search, Book, MessageCircle, Mail, Phone, FileText, Video, ChevronRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import SidebarMenu from "../components/sidebar-menu"

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const [faqItems] = useState([
    {
      id: "1",
      question: "How accurate is the 3D twin generation?",
      answer:
        "Our AI-powered 3D twin generation achieves 95-99% accuracy depending on the quality of input images. The system uses advanced photogrammetry and machine learning algorithms to create precise 3D models.",
      category: "accuracy",
    },
    {
      id: "2",
      question: "What file formats are supported for upload?",
      answer:
        "We support JPEG, PNG, WebP for images, and MP4, MOV, AVI for videos. Maximum file size is 100MB per file, and you can upload multiple files for better analysis.",
      category: "upload",
    },
    {
      id: "3",
      question: "How long does the authentication process take?",
      answer:
        "Typical authentication takes 2-5 minutes depending on file size and complexity. High-precision mode may take up to 10 minutes for more detailed analysis.",
      category: "process",
    },
    {
      id: "4",
      question: "Is my data secure and private?",
      answer:
        "Yes, all data is encrypted with AES-256 encryption, stored securely, and never shared with third parties. We are GDPR compliant and follow strict data protection protocols.",
      category: "security",
    },
    {
      id: "5",
      question: "Can I export authentication certificates?",
      answer:
        "Yes, you can export certificates as PDF documents with blockchain verification codes. These certificates are legally recognized and tamper-proof.",
      category: "certificates",
    },
    {
      id: "6",
      question: "What makes a good photo for analysis?",
      answer:
        "Use high-resolution images (minimum 1080p), good lighting, multiple angles, and ensure the jewelry fills most of the frame. Avoid blurry or heavily shadowed photos.",
      category: "photography",
    },
  ])

  const [tutorials] = useState([
    {
      title: "Getting Started with JewelAuth AI",
      description: "Learn the basics of jewelry authentication",
      duration: "5 min",
      type: "video",
    },
    {
      title: "Taking Perfect Photos for Analysis",
      description: "Photography tips for best results",
      duration: "3 min",
      type: "guide",
    },
    {
      title: "Understanding Authentication Results",
      description: "How to interpret your analysis reports",
      duration: "7 min",
      type: "video",
    },
    {
      title: "Security and Privacy Features",
      description: "Learn about our security protocols",
      duration: "4 min",
      type: "guide",
    },
  ])

  const [contactOptions] = useState([
    {
      title: "Live Chat",
      description: "Get instant help from our support team",
      icon: MessageCircle,
      action: "Start Chat",
      available: true,
    },
    {
      title: "Email Support",
      description: "Send us a detailed message",
      icon: Mail,
      action: "Send Email",
      available: true,
    },
    {
      title: "Phone Support",
      description: "Speak directly with an expert",
      icon: Phone,
      action: "Call Now",
      available: false,
    },
    {
      title: "Documentation",
      description: "Browse our comprehensive guides",
      icon: FileText,
      action: "View Docs",
      available: true,
    },
  ])

  const filteredFAQs = faqItems.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <SidebarMenu />
              <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
                <HelpCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Help & Support</h1>
                <p className="text-sm text-gray-600">Get assistance and learn how to use JewelAuth AI</p>
              </div>
            </div>
            <Button>Contact Support</Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search for help articles, tutorials, or FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="faq" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="faq">FAQ</TabsTrigger>
            <TabsTrigger value="tutorials">Tutorials</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          {/* FAQ Section */}
          <TabsContent value="faq">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Book className="h-5 w-5" />
                  <span>Frequently Asked Questions</span>
                </CardTitle>
                <CardDescription>Find answers to common questions about JewelAuth AI</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {filteredFAQs.map((item) => (
                    <AccordionItem key={item.id} value={item.id}>
                      <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                      <AccordionContent className="text-gray-600">{item.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>

                {filteredFAQs.length === 0 && searchQuery && (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No results found for "{searchQuery}"</p>
                    <Button variant="outline" className="mt-4 bg-transparent" onClick={() => setSearchQuery("")}>
                      Clear Search
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tutorials Section */}
          <TabsContent value="tutorials">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Video className="h-5 w-5" />
                  <span>Tutorials & Guides</span>
                </CardTitle>
                <CardDescription>Step-by-step guides to help you get the most out of JewelAuth AI</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {tutorials.map((tutorial, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          {tutorial.type === "video" ? (
                            <Video className="h-5 w-5 text-blue-600" />
                          ) : (
                            <FileText className="h-5 w-5 text-green-600" />
                          )}
                          <Badge variant="outline">{tutorial.duration}</Badge>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </div>
                      <h4 className="font-medium text-gray-900 mb-2">{tutorial.title}</h4>
                      <p className="text-sm text-gray-600">{tutorial.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contact Section */}
          <TabsContent value="contact">
            <div className="grid md:grid-cols-2 gap-6">
              {contactOptions.map((option, index) => {
                const Icon = option.icon
                return (
                  <Card key={index} className={option.available ? "cursor-pointer hover:shadow-md" : "opacity-50"}>
                    <CardContent className="pt-6">
                      <div className="text-center space-y-4">
                        <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto">
                          <Icon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 mb-2">{option.title}</h3>
                          <p className="text-sm text-gray-600 mb-4">{option.description}</p>
                          <Button disabled={!option.available} className="w-full">
                            {option.action}
                          </Button>
                          {!option.available && (
                            <p className="text-xs text-gray-500 mt-2">Available Mon-Fri 9AM-5PM EST</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Resources Section */}
          <TabsContent value="resources">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Start Guide</CardTitle>
                  <CardDescription>Essential steps to begin authenticating jewelry</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <span className="text-sm">Upload high-quality images or videos</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <span className="text-sm">Wait for AI analysis to complete</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <span className="text-sm">Review authentication results</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      4
                    </div>
                    <span className="text-sm">Download security certificate</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Best Practices</CardTitle>
                  <CardDescription>Tips for optimal authentication results</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm space-y-2">
                    <p>• Use natural lighting or professional jewelry photography setup</p>
                    <p>• Capture multiple angles (top, side, bottom views)</p>
                    <p>• Ensure jewelry fills at least 70% of the frame</p>
                    <p>• Clean the jewelry before photographing</p>
                    <p>• Use a neutral background (white or gray)</p>
                    <p>• Avoid reflective surfaces that cause glare</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>System Requirements</CardTitle>
                  <CardDescription>Technical specifications for optimal performance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm space-y-2">
                    <p>
                      <strong>Browser:</strong> Chrome 90+, Firefox 88+, Safari 14+
                    </p>
                    <p>
                      <strong>Internet:</strong> Minimum 10 Mbps upload speed
                    </p>
                    <p>
                      <strong>File Size:</strong> Maximum 100MB per file
                    </p>
                    <p>
                      <strong>Resolution:</strong> Minimum 1080p recommended
                    </p>
                    <p>
                      <strong>Formats:</strong> JPEG, PNG, WebP, MP4, MOV, AVI
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>API Documentation</CardTitle>
                  <CardDescription>For developers integrating with JewelAuth AI</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full bg-transparent">
                      <FileText className="h-4 w-4 mr-2" />
                      View API Docs
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Book className="h-4 w-4 mr-2" />
                      SDK Downloads
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Developer Forum
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
