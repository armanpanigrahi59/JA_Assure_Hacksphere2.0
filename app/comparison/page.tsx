"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Download, Share2, Eye, RotateCcw, Grid3X3, ChevronDown, ChevronUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import Link from "next/link"
import DualModelViewer from "../components/dual-model-viewer"
import ComparisonHeatmap from "../components/comparison-heatmap"
import IntegrityVerification from "../components/integrity-verification"
import SidebarMenu from "../components/sidebar-menu"
import AuthGuard from "@/components/auth-guard"

export default function ComparisonPage() {
  const [viewMode, setViewMode] = useState<"side-by-side" | "overlay" | "difference">("side-by-side")
  const [selectedMetric, setSelectedMetric] = useState<string>("overall")
  const [showDetailedAnalysis, setShowDetailedAnalysis] = useState(false)
  const [modelUrl, setModelUrl] = useState<string | null>(null)
  
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedModelUrl = localStorage.getItem('jewelryModelUrl');
      if (savedModelUrl) {
        setModelUrl(savedModelUrl);
      }
    }
  }, []);

  const comparisonData = {
    overallScore: 94.7,
    confidence: 98.2,
    processingTime: "2.3s",
    models: {
      original: "User Uploaded Model",
      reference: "AI Generated Twin",
    },
    mainMetrics: {
      shape: { score: 96.2, status: "excellent" },
      color: { score: 94.8, status: "excellent" },
      texture: { score: 92.1, status: "good" },
      defects: { score: 87.3, status: "fair" },
    },
    detailedMetrics: {
      shape: {
        volumeAccuracy: 98.7,
        edgeDefinition: 96.3,
        curvatureMatch: 94.1,
        symmetryAnalysis: 97.2,
        proportionalAccuracy: 95.8,
      },
      color: {
        rgbAccuracy: 94.8,
        hsvMatching: 92.3,
        labColorSpace: 96.1,
        spectralResponse: 89.7,
        metallicReflection: 91.4,
      },
      texture: {
        roughnessAnalysis: 92.8,
        patternRecognition: 87.2,
        surfaceNormals: 94.6,
        microGeometry: 89.3,
        finishQuality: 93.7,
      },
      defects: {
        scratchDetection: 87.3,
        dentAnalysis: 95.6,
        crackDetection: 98.9,
        wearAssessment: 84.2,
        structuralIntegrity: 97.8,
      },
    },
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "text-green-600"
      case "good":
        return "text-blue-600"
      case "fair":
        return "text-yellow-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "excellent":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">Excellent</Badge>
      case "good":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">Good</Badge>
      case "fair":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300">
            Needs Review
          </Badge>
        )
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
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
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" className="hidden md:flex">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Dashboard
                  </Button>
                </Link>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">3D Model Comparison</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Detailed comparative analysis results</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge
                  variant="outline"
                  className="text-green-700 dark:text-green-300 border-green-200 dark:border-green-700"
                >
                  Score: {comparisonData.overallScore}%
                </Badge>
                <Button variant="outline" size="sm" className="hidden md:flex bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
                <Button variant="outline" size="sm" className="hidden md:flex bg-transparent">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* 3D Model Comparison - Now at the top */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>3D Model Comparison</CardTitle>
                  <CardDescription>Interactive comparison of original and AI-generated twin models</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant={viewMode === "side-by-side" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("side-by-side")}
                  >
                    <Grid3X3 className="h-4 w-4 mr-1" />
                    <span className="hidden md:inline">Side by Side</span>
                  </Button>
                  <Button
                    variant={viewMode === "overlay" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("overlay")}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    <span className="hidden md:inline">Overlay</span>
                  </Button>
                  <Button
                    variant={viewMode === "difference" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("difference")}
                  >
                    <RotateCcw className="h-4 w-4 mr-1" />
                    <span className="hidden md:inline">Difference</span>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="h-[500px] p-0">
              <DualModelViewer viewMode={viewMode} modelUrl={modelUrl} />
            </CardContent>
          </Card>

          {/* Compact Authentication Results */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                      {comparisonData.overallScore}%
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Match Score</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300 px-3 py-1">
                    Authenticated
                  </Badge>
                </div>
                <div className="text-right text-sm text-gray-600 dark:text-gray-400">
                  <div>
                    Confidence:{" "}
                    <span className="font-medium text-green-600 dark:text-green-400">{comparisonData.confidence}%</span>
                  </div>
                  <div>
                    Time: <span className="font-medium">{comparisonData.processingTime}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3 mb-4">
                {Object.entries(comparisonData.mainMetrics).map(([key, metric]) => (
                  <div key={key} className="text-center p-3 bg-gray-50 dark:bg-slate-800 rounded-lg">
                    <div className={`text-lg font-bold mb-1 ${getStatusColor(metric.status)}`}>{metric.score}%</div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 capitalize mb-1">{key}</p>
                    <div className="scale-75">{getStatusBadge(metric.status)}</div>
                  </div>
                ))}
              </div>

              {/* Detailed Analysis Toggle - Compact */}
              <Collapsible open={showDetailedAnalysis} onOpenChange={setShowDetailedAnalysis}>
                <CollapsibleTrigger asChild>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    {showDetailedAnalysis ? (
                      <>
                        <ChevronUp className="h-4 w-4 mr-2" />
                        Hide Details
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4 mr-2" />
                        Show Details
                      </>
                    )}
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    {Object.entries(comparisonData.detailedMetrics).map(([category, metrics]) => (
                      <Card key={category} className="border-0 bg-gray-50 dark:bg-slate-800">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm capitalize">{category} Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {Object.entries(metrics).map(([metric, value]) => (
                            <div key={metric}>
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-xs font-medium capitalize">
                                  {metric.replace(/([A-Z])/g, " $1")}
                                </span>
                                <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{value}%</span>
                              </div>
                              <Progress value={value} className="h-1" />
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Heatmap and Analysis */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Difference Heatmap</CardTitle>
                  <CardDescription>Visual representation of differences between models</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px] p-0">
                  <ComparisonHeatmap selectedMetric={selectedMetric} />
                </CardContent>
              </Card>

              {/* Analysis Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Analysis Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <h4 className="font-medium text-green-800 dark:text-green-300 mb-2">✓ Authentication Successful</h4>
                    <p className="text-sm text-green-700 dark:text-green-400">
                      The jewelry piece matches the reference model with {comparisonData.overallScore}% accuracy. All
                      critical authentication markers are present and verified.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900 dark:text-white">Key Findings:</h4>
                    <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                      <li>• Geometric structure matches reference model (96.2%)</li>
                      <li>• Material composition verified (94.8%)</li>
                      <li>• Surface texture analysis complete (92.1%)</li>
                      <li>• Minor surface wear detected (87.3%)</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Integrity Verification */}
            <div className="space-y-6">
              <IntegrityVerification />
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
