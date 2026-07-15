"use client"

import { useState } from "react"
import {
  ArrowLeft,
  Download,
  Share2,
  Eye,
  Grid3X3,
  Star,
  Calendar,
  User,
  Tag,
  FileText,
  Shield,
  TrendingUp,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"
import SidebarMenu from "../../components/sidebar-menu"
import JewelryViewer3D from "../../components/jewelry-viewer-3d"
import AuthGuard from "@/components/auth-guard"

interface ModelDashboardProps {
  params: {
    id: string
  }
}

export default function ModelDashboard({ params }: ModelDashboardProps) {
  const [viewMode, setViewMode] = useState<"3d" | "analysis" | "history">("3d")

  
  const modelData = {
    id: params.id,
    name: "Diamond Engagement Ring - 2.5ct",
    type: "Ring",
    category: "Diamond Jewelry",
    createdDate: "2024-01-15",
    lastModified: "2024-01-16",
    size: "45.2 MB",
    score: 96.8,
    thumbnail: "/placeholder.svg?height=400&width=400&text=💍",
    tags: ["diamond", "engagement", "platinum", "2.5ct"],
    isFavorite: true,
    owner: "Dr. Sarah Johnson",
    status: "completed",
    description:
      "Exceptional 2.5-carat diamond engagement ring set in platinum with intricate vintage-inspired details and superior craftsmanship.",
    metrics: {
      authenticity: 96.8,
      quality: 94.2,
      craftsmanship: 97.1,
      materials: 95.6,
    },
    history: [
      { date: "2024-01-16", action: "Analysis completed", user: "System" },
      { date: "2024-01-15", action: "3D model generated", user: "AI Engine" },
      { date: "2024-01-15", action: "Photos uploaded", user: "Dr. Sarah Johnson" },
      { date: "2024-01-15", action: "Model created", user: "Dr. Sarah Johnson" },
    ],
    specifications: {
      dimensions: "20.5mm x 15.2mm x 8.1mm",
      weight: "4.2g",
      material: "Platinum 950",
      gemstone: "Diamond - 2.5ct, VS1, H Color",
      setting: "Prong Setting",
      style: "Vintage Inspired",
    },
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        {/* Header */}
        <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <SidebarMenu />
                <Link href="/library">
                  <Button variant="ghost" size="sm">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Library
                  </Button>
                </Link>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">{modelData.name}</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Model ID: {modelData.id}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Star className={`h-4 w-4 mr-2 ${modelData.isFavorite ? "text-yellow-500 fill-current" : ""}`} />
                  {modelData.isFavorite ? "Favorited" : "Add to Favorites"}
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Model Overview */}
          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            {/* 3D Viewer */}
            <div className="lg:col-span-2">
              <Card className="h-[600px]">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>3D Model Viewer</CardTitle>
                      <CardDescription>Interactive 3D visualization of your jewelry piece</CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant={viewMode === "3d" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setViewMode("3d")}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        3D View
                      </Button>
                      <Button
                        variant={viewMode === "analysis" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setViewMode("analysis")}
                      >
                        <Grid3X3 className="h-4 w-4 mr-1" />
                        Analysis
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="h-[500px] p-0">
                  <JewelryViewer3D isProcessing={false} />
                </CardContent>
              </Card>
            </div>

            {/* Model Info */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    Authentication Score
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">{modelData.score}%</div>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
                      Authenticated
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    {Object.entries(modelData.metrics).map(([key, value]) => (
                      <div key={key}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium capitalize">{key}</span>
                          <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{value}%</span>
                        </div>
                        <Progress value={value} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Model Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="h-5 w-5 mr-2" />
                    Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">Created: {modelData.createdDate}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">Owner: {modelData.owner}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">Size: {modelData.size}</span>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <Tag className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium">Tags:</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {modelData.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{modelData.description}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Detailed Information Tabs */}
          <Tabs defaultValue="specifications" className="space-y-6">
            <TabsList>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="analysis">Analysis Report</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            <TabsContent value="specifications">
              <Card>
                <CardHeader>
                  <CardTitle>Technical Specifications</CardTitle>
                  <CardDescription>Detailed measurements and material information</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries(modelData.specifications).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex justify-between items-center p-3 bg-gray-50 dark:bg-slate-800 rounded-lg"
                      >
                        <span className="font-medium capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                        <span className="text-gray-600 dark:text-gray-400">{value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analysis">
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Analysis Report</CardTitle>
                  <CardDescription>Comprehensive authentication and quality assessment</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                      <h4 className="font-medium text-green-800 dark:text-green-300 mb-2">
                        ✓ Authentication Successful
                      </h4>
                      <p className="text-sm text-green-700 dark:text-green-400">
                        This jewelry piece has been successfully authenticated with a confidence score of{" "}
                        {modelData.score}%. All critical markers and characteristics match expected patterns for genuine
                        items of this type.
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-3">Key Findings</h4>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                          <li>• Material composition verified as genuine platinum</li>
                          <li>• Diamond quality matches certification standards</li>
                          <li>• Craftsmanship consistent with high-end jewelry</li>
                          <li>• No signs of counterfeiting or reproduction</li>
                          <li>• Surface condition excellent with minimal wear</li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-3">Recommendations</h4>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                          <li>• Suitable for insurance valuation</li>
                          <li>• Recommended for resale certification</li>
                          <li>• Consider professional cleaning for optimal presentation</li>
                          <li>• Store in protective environment to maintain condition</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history">
              <Card>
                <CardHeader>
                  <CardTitle>Model History</CardTitle>
                  <CardDescription>Timeline of all activities and changes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {modelData.history.map((entry, index) => (
                      <div
                        key={index}
                        className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg"
                      >
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">
                            {entry.user
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-gray-900 dark:text-white">{entry.action}</p>
                            <span className="text-sm text-gray-500 dark:text-gray-400">{entry.date}</span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">by {entry.user}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AuthGuard>
  )
}
