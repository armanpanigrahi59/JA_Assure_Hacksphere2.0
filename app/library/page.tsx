"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Search,
  Grid3X3,
  List,
  Calendar,
  Download,
  Share2,
  Copy,
  Archive,
  Trash2,
  Eye,
  ExternalLink,
  MoreHorizontal,
  Plus,
  Loader2,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import SidebarMenu from "../components/sidebar-menu"
import { ThemeToggle } from "../components/theme-toggle"
import AuthGuard from "@/components/auth-guard"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"

interface TwinModel {
  id: string
  name: string
  userId: string
  originalImages: string[]
  metadata: {
    dimensions: { width: number; height: number; depth: number }
    volume: number
    surfaceArea: number
    complexity: number
    quality: number
  }
  processingResults: {
    confidence: number
    authenticity: number
    anomalies: string[]
    recommendations: string[]
  }
  createdAt: string
  updatedAt: string
  status: "processing" | "completed" | "failed"
}

export default function Library() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("date")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [twinModels, setTwinModels] = useState<TwinModel[]>([])
  const [loading, setLoading] = useState(true)
  const [storageStats, setStorageStats] = useState({
    totalStorage: 500,
    usedStorage: 0,
    totalModels: 0,
    favoriteModels: 0,
    sharedModels: 0,
  })

  const { user } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    const fetchModels = async () => {
      if (!user?.id) return

      try {
        setLoading(true)
        const response = await fetch(`/api/models?userId=${user.id}`)
        if (response.ok) {
          const data = await response.json()
          setTwinModels(data.models || [])
        } else {
          toast({
            title: "Error",
            description: "Failed to load your models",
            variant: "destructive",
          })
        }

        
        const analyticsResponse = await fetch(`/api/analytics?userId=${user.id}`)
        if (analyticsResponse.ok) {
          const analyticsData = await analyticsResponse.json()
          setStorageStats({
            totalStorage: 500,
            usedStorage: analyticsData.analytics.stats.totalModels * 35.2, 
            totalModels: analyticsData.analytics.stats.totalModels,
            favoriteModels: Math.floor(analyticsData.analytics.stats.totalModels * 0.3), 
            sharedModels: Math.floor(analyticsData.analytics.stats.totalModels * 0.2), 
          })
        }
      } catch (error) {
        console.error("Error fetching models:", error)
        toast({
          title: "Error",
          description: "Failed to load your models",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchModels()
  }, [user?.id, toast])

  const categories = ["all", "Diamond Jewelry", "Gold Jewelry", "Gemstone Jewelry", "Pearl Jewelry"]

  const filteredModels = twinModels.filter((model) => {
    const matchesSearch = model.name.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesCategory = selectedCategory === "all"
    return matchesSearch && matchesCategory
  })

  const sortedModels = [...filteredModels].sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name)
      case "score":
        return b.processingResults.authenticity - a.processingResults.authenticity
      case "size":
        return b.metadata.volume - a.metadata.volume
      default: 
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }
  })

  const handleModelClick = (modelId: string) => {
    router.push(`/library/${modelId}`)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>
      case "processing":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Processing</Badge>
      case "failed":
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const handleDeleteModel = async (modelId: string, e: React.MouseEvent) => {
    e.stopPropagation()

    if (!confirm("Are you sure you want to delete this model?")) return

    try {
      const response = await fetch(`/api/models/${modelId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setTwinModels((prev) => prev.filter((model) => model.id !== modelId))
        toast({
          title: "Success",
          description: "Model deleted successfully",
        })
      } else {
        throw new Error("Failed to delete model")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete model",
        variant: "destructive",
      })
    }
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        {/* Header */}
        <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <SidebarMenu />
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">3D Twin Library</h1>
              </div>
              <div className="flex items-center space-x-2">
                <ThemeToggle />
                <Button onClick={() => router.push("/dashboard")}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Model
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Storage Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Models</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{storageStats.totalModels}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Storage Used</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {storageStats.usedStorage.toFixed(1)} GB
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {twinModels.filter((m) => m.status === "completed").length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Processing</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {twinModels.filter((m) => m.status === "processing").length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex flex-1 items-center space-x-4">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search models..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category === "all" ? "All Categories" : category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="date">Date Created</SelectItem>
                      <SelectItem value="name">Name</SelectItem>
                      <SelectItem value="score">Auth Score</SelectItem>
                      <SelectItem value="size">Size</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="flex border rounded-lg">
                    <Button
                      variant={viewMode === "grid" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid3X3 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Models Display */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList>
              <TabsTrigger value="all">All Models ({sortedModels.length})</TabsTrigger>
              <TabsTrigger value="favorites">
                Completed ({sortedModels.filter((m) => m.status === "completed").length})
              </TabsTrigger>
              <TabsTrigger value="recent">
                Processing ({sortedModels.filter((m) => m.status === "processing").length})
              </TabsTrigger>
              <TabsTrigger value="shared">
                Failed ({sortedModels.filter((m) => m.status === "failed").length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin" />
                  <span className="ml-2">Loading your models...</span>
                </div>
              ) : sortedModels.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <p className="text-gray-500 dark:text-gray-400 mb-4">No models found</p>
                    <Button onClick={() => router.push("/dashboard")}>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Your First Model
                    </Button>
                  </CardContent>
                </Card>
              ) : viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {sortedModels.map((model) => (
                    <Card
                      key={model.id}
                      className="group hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                      onClick={() => handleModelClick(model.id)}
                    >
                      <CardContent className="p-0">
                        <div className="relative">
                          <img
                            src={model.originalImages[0] || "/placeholder.svg?height=200&width=200&text=💍"}
                            alt={model.name}
                            className="w-full h-48 object-cover rounded-t-lg"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg flex items-center justify-center">
                            <Button variant="secondary" size="sm" className="bg-white/90 hover:bg-white">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              View Dashboard
                            </Button>
                          </div>
                          <div className="absolute top-2 right-2 flex space-x-1">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  View 3D Model
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <Download className="h-4 w-4 mr-2" />
                                  Download
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <Share2 className="h-4 w-4 mr-2" />
                                  Share
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <Copy className="h-4 w-4 mr-2" />
                                  Duplicate
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <Archive className="h-4 w-4 mr-2" />
                                  Archive
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="text-red-600"
                                  onClick={(e) => handleDeleteModel(model.id, e)}
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                          <div className="absolute bottom-2 left-2">{getStatusBadge(model.status)}</div>
                        </div>

                        <div className="p-4">
                          <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {model.name}
                          </h3>

                          <div className="flex items-center justify-between mb-3">
                            <span className="text-sm text-gray-600 dark:text-gray-400">3D Model</span>
                            <div className="flex items-center space-x-1">
                              <span className="text-sm font-medium text-green-600 dark:text-green-400">
                                {model.processingResults.authenticity.toFixed(1)}%
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>{new Date(model.createdAt).toLocaleDateString()}</span>
                            </div>
                            <span>{(model.metadata.volume || 35.2).toFixed(1)} MB</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-0">
                    <div className="space-y-0">
                      {sortedModels.map((model, index) => (
                        <div
                          key={model.id}
                          className={`flex items-center p-4 hover:bg-gray-50 dark:hover:bg-slate-800 cursor-pointer transition-colors ${index !== sortedModels.length - 1 ? "border-b" : ""}`}
                          onClick={() => handleModelClick(model.id)}
                        >
                          <img
                            src={model.originalImages[0] || "/placeholder.svg"}
                            alt={model.name}
                            className="w-16 h-16 object-cover rounded-lg mr-4"
                          />

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-1">
                              <h3 className="font-medium text-gray-900 dark:text-white truncate hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                {model.name}
                              </h3>
                            </div>

                            <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                              <span>3D Model</span>
                              <span>{new Date(model.createdAt).toLocaleDateString()}</span>
                              <span>{(model.metadata.volume || 35.2).toFixed(1)} MB</span>
                              <span className="font-medium text-green-600 dark:text-green-400">
                                {model.processingResults.authenticity.toFixed(1)}%
                              </span>
                            </div>

                            <div className="flex items-center space-x-2 mt-2">{getStatusBadge(model.status)}</div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                              <Download className="h-4 w-4" />
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <Share2 className="h-4 w-4 mr-2" />
                                  Share
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <Copy className="h-4 w-4 mr-2" />
                                  Duplicate
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  className="text-red-600"
                                  onClick={(e) => handleDeleteModel(model.id, e)}
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AuthGuard>
  )
}
