"use client"

import { useState, useEffect } from "react"
import { Shield, Gem, CheckCircle, AlertTriangle, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import JewelryViewer3D from "../components/jewelry-viewer-3d"
import QRUploadSystem from "../components/qr-upload-system"
import AuthenticationResults from "../components/authentication-results"
import SidebarMenu from "../components/sidebar-menu"
import { ThemeToggle } from "../components/theme-toggle"
import AuthGuard from "@/components/auth-guard"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"

type ProcessingStage = "idle" | "uploading" | "analyzing" | "generating" | "comparing" | "complete"

interface ProcessingModel {
  id: string
  name: string
  status: ProcessingStage
  progress: number
  modelFilename?: string
  results?: any
}

export default function Dashboard() {
  const [currentStage, setCurrentStage] = useState<ProcessingStage>("idle")
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [progress, setProgress] = useState(0)
  const [authenticationScore, setAuthenticationScore] = useState<number | null>(null)
  const [currentModel, setCurrentModel] = useState<ProcessingModel | null>(null)
  const [modelUrl, setModelUrl] = useState<string | null>(null)
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    
    if (currentStage === "complete") {
      toast({
        title: "Processing Complete",
        description: "Your jewelry authentication analysis is ready.",
      })
    }
  }, [currentStage, toast])

  
  
  const handleFileUpload = async (files: File[]) => {
    setUploadedFiles(files)
    setCurrentStage("uploading")
    setProgress(10)
    
    
    
    
    setTimeout(() => {
      setCurrentStage("analyzing")
      setProgress(25)
    }, 2000);
    
    setTimeout(() => {
      setCurrentStage("generating")
      setProgress(50)
    }, 4000);
    
    setTimeout(() => {
      setCurrentStage("comparing")
      setProgress(75)
    }, 6000);
    
    setTimeout(() => {
      setCurrentStage("complete")
      setProgress(100)
      setAuthenticationScore(Math.floor(Math.random() * 10) + 90) // Random score between 90-99
    }, 8000);
  }

  

  const getStageDescription = () => {
    switch (currentStage) {
      case "uploading":
        return "Processing uploaded photos..."
      case "analyzing":
        return "Analyzing jewelry structure and features..."
      case "generating":
        return "Generating photorealistic 3D twin model..."
      case "comparing":
        return "Comparing with reference database..."
      case "complete":
        return "Authentication analysis complete"
      default:
        return "Ready to authenticate jewelry"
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
                <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
                  <Gem className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">JewelAuth AI</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">3D Twin Authentication System</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <ThemeToggle />
                <Badge
                  variant="outline"
                  className="text-green-700 dark:text-green-300 border-green-200 dark:border-green-700"
                >
                  <Shield className="h-3 w-3 mr-1" />
                  Secure
                </Badge>
                <Badge
                  variant="outline"
                  className="text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-700 hidden md:flex"
                >
                  AI Powered
                </Badge>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Hero Section */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Photorealistic 3D Twin Generation</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              From Pixels to Precision: Advanced 3D reconstruction and authenticity assurance using embedded security
              protocols for jewelry authentication
            </p>
          </div>

          {/* Progress Indicator */}
          {currentStage !== "idle" && (
            <Card className="mb-8">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-4 mb-4">
                  {currentStage !== "complete" ? (
                    <Loader2 className="h-5 w-5 animate-spin text-blue-600 dark:text-blue-400" />
                  ) : (
                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">{getStageDescription()}</p>
                    <Progress value={progress} className="mt-2" />
                  </div>
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{progress}%</span>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - QR Upload and Controls */}
            <div className="space-y-6">
              <QRUploadSystem
                onFileUpload={handleFileUpload}
                onModelLoaded={(url) => {
                  
                  setModelUrl(url);
                  
                  
                  localStorage.setItem('jewelryModelUrl', url);
                  
                  
                  const modelId = Math.random().toString(36).substring(2, 15);
                  
                  
                  const filename = url.split('/').pop();
                  setCurrentModel({
                    id: modelId,
                    name: `Model ${modelId}`,
                    status: "analyzing",
                    progress: 25,
                    modelFilename: filename || ''
                  });
                }}
              />

              {/* Authentication Results */}
              {currentStage === "complete" && authenticationScore && (
                <AuthenticationResults score={authenticationScore} />
              )}

              {/* Security Features */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>Security Protocols</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm">End-to-end encryption</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm">Blockchain verification</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm">Tamper-proof analysis</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm">GDPR compliant</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - 3D Viewer */}
            <div className="space-y-6">
              <Card className="h-[600px]">
                <CardHeader>
                  <CardTitle>3D Twin Visualization</CardTitle>
                  <CardDescription>Real-time photorealistic 3D reconstruction of your jewelry piece</CardDescription>
                </CardHeader>
                <CardContent className="h-[500px] p-0">
                  <JewelryViewer3D 
                    isProcessing={currentStage !== "idle" && currentStage !== "complete"} 
                    modelUrl={modelUrl} 
                    progress={progress}
                  />
                </CardContent>
              </Card>

              {/* Analysis Tabs */}
              {currentStage === "complete" && (
                <Card>
                  <CardContent className="pt-6">
                    <Tabs defaultValue="comparison" className="w-full">
                      <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="comparison">Comparison</TabsTrigger>
                        <TabsTrigger value="shape">Shape</TabsTrigger>
                        <TabsTrigger value="texture">Texture</TabsTrigger>
                        <TabsTrigger value="defects">Defects</TabsTrigger>
                      </TabsList>
                      <TabsContent value="comparison" className="mt-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">Overall Match</span>
                            <span className="text-sm font-bold text-green-600 dark:text-green-400">
                              {authenticationScore}%
                            </span>
                          </div>
                          <Progress value={authenticationScore || 0} className="h-2" />
                        </div>
                      </TabsContent>
                      <TabsContent value="shape" className="mt-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">Geometric Accuracy</span>
                            <span className="text-sm font-bold text-green-600 dark:text-green-400">96.2%</span>
                          </div>
                          <Progress value={96.2} className="h-2" />
                        </div>
                      </TabsContent>
                      <TabsContent value="texture" className="mt-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">Surface Analysis</span>
                            <span className="text-sm font-bold text-green-600 dark:text-green-400">92.8%</span>
                          </div>
                          <Progress value={92.8} className="h-2" />
                        </div>
                      </TabsContent>
                      <TabsContent value="defects" className="mt-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">Defect Detection</span>
                            <span className="text-sm font-bold text-yellow-600 dark:text-yellow-400">3 Minor</span>
                          </div>
                          <Alert>
                            <AlertTriangle className="h-4 w-4" />
                            <AlertDescription>Minor surface scratches detected on the band</AlertDescription>
                          </Alert>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
