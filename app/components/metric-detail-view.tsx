"use client"
import { ArrowLeft, TrendingUp, CheckCircle, BarChart3, PieChart, Activity } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface MetricDetailProps {
  metric: string
  data: {
    score: number
    confidence: number
    details: string
  }
  onBack: () => void
}

export default function MetricDetailView({ metric, data, onBack }: MetricDetailProps) {
  const getMetricIcon = (metric: string) => {
    switch (metric) {
      case "shape":
        return <BarChart3 className="h-6 w-6" />
      case "color":
        return <PieChart className="h-6 w-6" />
      case "texture":
        return <Activity className="h-6 w-6" />
      default:
        return <TrendingUp className="h-6 w-6" />
    }
  }

  const getDetailedAnalysis = (metric: string) => {
    const analyses = {
      shape: {
        title: "Geometric Structure Analysis",
        description: "Comprehensive 3D shape comparison using advanced geometric algorithms",
        subMetrics: [
          { name: "Volume Accuracy", value: 98.7, status: "excellent" },
          { name: "Edge Definition", value: 96.3, status: "excellent" },
          { name: "Curvature Match", value: 94.1, status: "good" },
          { name: "Symmetry Analysis", value: 97.2, status: "excellent" },
          { name: "Proportional Accuracy", value: 95.8, status: "excellent" },
        ],
        findings: [
          "Perfect geometric alignment detected",
          "All critical dimensions match within 0.1mm tolerance",
          "Minor curvature variations in decorative elements",
          "Structural integrity confirmed",
        ],
        technicalDetails: {
          algorithm: "Advanced Mesh Comparison with ICP Registration",
          precision: "±0.05mm",
          dataPoints: "2.3M vertices analyzed",
          processingTime: "1.2s",
        },
      },
      color: {
        title: "Color Space Analysis",
        description: "Multi-spectral color matching across different lighting conditions",
        subMetrics: [
          { name: "RGB Accuracy", value: 94.8, status: "excellent" },
          { name: "HSV Matching", value: 92.3, status: "good" },
          { name: "LAB Color Space", value: 96.1, status: "excellent" },
          { name: "Spectral Response", value: 89.7, status: "good" },
          { name: "Metallic Reflection", value: 91.4, status: "good" },
        ],
        findings: [
          "Gold alloy composition matches reference",
          "Surface oxidation patterns consistent",
          "Minor color variations in shadowed areas",
          "Gemstone color profile verified",
        ],
        technicalDetails: {
          algorithm: "Multi-Spectral Color Analysis with Machine Learning",
          colorSpace: "sRGB, Adobe RGB, LAB",
          dataPoints: "15K color samples",
          processingTime: "0.8s",
        },
      },
      texture: {
        title: "Surface Texture Analysis",
        description: "Microscopic surface pattern and texture comparison",
        subMetrics: [
          { name: "Roughness Analysis", value: 92.8, status: "good" },
          { name: "Pattern Recognition", value: 87.2, status: "fair" },
          { name: "Surface Normals", value: 94.6, status: "excellent" },
          { name: "Micro-geometry", value: 89.3, status: "good" },
          { name: "Finish Quality", value: 93.7, status: "excellent" },
        ],
        findings: [
          "Consistent brushed finish pattern",
          "Manufacturing tool marks match",
          "Some wear patterns detected on high-contact areas",
          "Surface treatment verified",
        ],
        technicalDetails: {
          algorithm: "Wavelet-based Texture Analysis",
          resolution: "0.01mm surface detail",
          dataPoints: "890K texture samples",
          processingTime: "1.5s",
        },
      },
      dimensions: {
        title: "Dimensional Accuracy",
        description: "Precise measurement comparison of all physical dimensions",
        subMetrics: [
          { name: "Length Accuracy", value: 99.2, status: "excellent" },
          { name: "Width Accuracy", value: 98.9, status: "excellent" },
          { name: "Height Accuracy", value: 97.8, status: "excellent" },
          { name: "Diameter Match", value: 98.5, status: "excellent" },
          { name: "Thickness Consistency", value: 96.7, status: "excellent" },
        ],
        findings: [
          "All major dimensions within tolerance",
          "Ring size matches exactly",
          "Stone setting dimensions verified",
          "Band thickness consistent throughout",
        ],
        technicalDetails: {
          algorithm: "Precision Coordinate Measurement",
          accuracy: "±0.01mm",
          dataPoints: "500K measurement points",
          processingTime: "0.6s",
        },
      },
      defects: {
        title: "Defect Detection Analysis",
        description: "Comprehensive surface and structural defect identification",
        subMetrics: [
          { name: "Scratch Detection", value: 87.3, status: "fair" },
          { name: "Dent Analysis", value: 95.6, status: "excellent" },
          { name: "Crack Detection", value: 98.9, status: "excellent" },
          { name: "Wear Assessment", value: 84.2, status: "fair" },
          { name: "Structural Integrity", value: 97.8, status: "excellent" },
        ],
        findings: [
          "3 minor surface scratches detected on band",
          "No structural damage found",
          "Normal wear patterns for age",
          "All gemstones securely mounted",
        ],
        technicalDetails: {
          algorithm: "AI-Powered Defect Recognition",
          sensitivity: "0.005mm defect detection",
          dataPoints: "1.2M surface points",
          processingTime: "2.1s",
        },
      },
      material: {
        title: "Material Property Analysis",
        description: "Advanced material composition and property verification",
        subMetrics: [
          { name: "Metal Composition", value: 95.6, status: "excellent" },
          { name: "Alloy Verification", value: 94.3, status: "excellent" },
          { name: "Gemstone Analysis", value: 97.1, status: "excellent" },
          { name: "Density Match", value: 92.8, status: "good" },
          { name: "Hardness Profile", value: 89.4, status: "good" },
        ],
        findings: [
          "18K gold composition confirmed",
          "Diamond authenticity verified",
          "Proper alloy ratios detected",
          "Material density within expected range",
        ],
        technicalDetails: {
          algorithm: "Spectroscopic Material Analysis",
          accuracy: "±0.1% composition",
          dataPoints: "200K spectral points",
          processingTime: "1.8s",
        },
      },
    }

    return analyses[metric as keyof typeof analyses] || analyses.shape
  }

  const analysis = getDetailedAnalysis(metric)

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
        return <Badge className="bg-green-100 text-green-800">Excellent</Badge>
      case "good":
        return <Badge className="bg-blue-100 text-blue-800">Good</Badge>
      case "fair":
        return <Badge className="bg-yellow-100 text-yellow-800">Fair</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Overview
        </Button>
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">{getMetricIcon(metric)}</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 capitalize">{analysis.title}</h2>
            <p className="text-gray-600">{analysis.description}</p>
          </div>
        </div>
      </div>

      {/* Overall Score Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">{data.score}%</div>
              <p className="text-sm text-gray-600">Overall Score</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">{data.confidence}%</div>
              <p className="text-sm text-gray-600">Confidence Level</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">{analysis.technicalDetails.processingTime}</div>
              <p className="text-sm text-gray-600">Processing Time</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Analysis Tabs */}
      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="metrics" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="metrics">Sub-Metrics</TabsTrigger>
              <TabsTrigger value="findings">Key Findings</TabsTrigger>
              <TabsTrigger value="technical">Technical Details</TabsTrigger>
            </TabsList>

            <TabsContent value="metrics" className="mt-6 space-y-4">
              {analysis.subMetrics.map((subMetric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{subMetric.name}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`font-bold ${getStatusColor(subMetric.status)}`}>{subMetric.value}%</span>
                      {getStatusBadge(subMetric.status)}
                    </div>
                  </div>
                  <Progress value={subMetric.value} className="h-2" />
                </div>
              ))}
            </TabsContent>

            <TabsContent value="findings" className="mt-6 space-y-4">
              {analysis.findings.map((finding, index) => (
                <Alert key={index}>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>{finding}</AlertDescription>
                </Alert>
              ))}
            </TabsContent>

            <TabsContent value="technical" className="mt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Algorithm</h4>
                    <p className="text-sm text-gray-600">{analysis.technicalDetails.algorithm}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Precision</h4>
                    <p className="text-sm text-gray-600">{analysis.technicalDetails.accuracy}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Data Points</h4>
                    <p className="text-sm text-gray-600">{analysis.technicalDetails.dataPoints}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Processing Time</h4>
                    <p className="text-sm text-gray-600">{analysis.technicalDetails.processingTime}</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Performance Chart Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Visualization</CardTitle>
          <CardDescription>Detailed analysis charts and graphs for {metric} comparison</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 font-medium">Interactive Charts Coming Soon</p>
              <p className="text-sm text-gray-500">Detailed visualization of {metric} analysis data</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
