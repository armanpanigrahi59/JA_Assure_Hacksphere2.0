"use client"

import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ChevronRight, TrendingUp, TrendingDown, Minus, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import MetricDetailView from "./metric-detail-view"

interface ComparisonMatrixProps {
  data: {
    overallScore: number
    confidence: number
    metrics: {
      [key: string]: {
        score: number
        confidence: number
        details: string
      }
    }
  }
  onMetricSelect: (metric: string) => void
  selectedMetric: string
}

export default function ComparisonMatrix({ data, onMetricSelect, selectedMetric }: ComparisonMatrixProps) {
  const [detailView, setDetailView] = useState<string | null>(null)

  const getScoreColor = (score: number) => {
    if (score >= 95) return "text-green-600"
    if (score >= 90) return "text-green-500"
    if (score >= 80) return "text-yellow-600"
    if (score >= 70) return "text-orange-600"
    return "text-red-600"
  }

  const getScoreIcon = (score: number) => {
    if (score >= 90) return <TrendingUp className="h-4 w-4 text-green-600" />
    if (score >= 70) return <Minus className="h-4 w-4 text-yellow-600" />
    return <TrendingDown className="h-4 w-4 text-red-600" />
  }

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 95)
      return (
        <Badge variant="outline" className="text-green-700 border-green-300">
          High
        </Badge>
      )
    if (confidence >= 85)
      return (
        <Badge variant="outline" className="text-yellow-700 border-yellow-300">
          Medium
        </Badge>
      )
    return (
      <Badge variant="outline" className="text-red-700 border-red-300">
        Low
      </Badge>
    )
  }

  if (detailView) {
    return <MetricDetailView metric={detailView} data={data.metrics[detailView]} onBack={() => setDetailView(null)} />
  }

  return (
    <div className="space-y-4">
      {/* Overall Score */}
      <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold text-gray-900">Overall Comparison Score</span>
          <div className="flex items-center space-x-2">
            {getScoreIcon(data.overallScore)}
            <span className={`text-xl font-bold ${getScoreColor(data.overallScore)}`}>{data.overallScore}%</span>
          </div>
        </div>
        <Progress value={data.overallScore} className="h-3 mb-2" />
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Confidence: {data.confidence}%</span>
          {getConfidenceBadge(data.confidence)}
        </div>
      </div>

      {/* Individual Metrics */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-900">Detailed Analysis</h4>

        {Object.entries(data.metrics).map(([key, metric]) => (
          <div
            key={key}
            className={`p-3 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
              selectedMetric === key ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
            }`}
            onClick={() => onMetricSelect(key)}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-gray-900 capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                {selectedMetric === key && <ChevronRight className="h-4 w-4 text-blue-600" />}
              </div>
              <div className="flex items-center space-x-2">
                {getScoreIcon(metric.score)}
                <span className={`font-bold ${getScoreColor(metric.score)}`}>{metric.score}%</span>
              </div>
            </div>

            <Progress value={metric.score} className="h-2 mb-2" />

            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">{metric.details}</span>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500">Confidence: {metric.confidence}%</span>
                {getConfidenceBadge(metric.confidence)}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    setDetailView(key)
                  }}
                  className="h-6 px-2 text-xs"
                >
                  <Eye className="h-3 w-3 mr-1" />
                  Details
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Statistical Summary */}
      <div className="p-4 bg-gray-50 rounded-lg">
        <h5 className="font-medium text-gray-900 mb-3">Statistical Summary</h5>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Highest Score:</span>
            <div className="font-semibold text-green-600">Dimensions (98.5%)</div>
          </div>
          <div>
            <span className="text-gray-600">Lowest Score:</span>
            <div className="font-semibold text-yellow-600">Defects (87.3%)</div>
          </div>
          <div>
            <span className="text-gray-600">Average Score:</span>
            <div className="font-semibold text-blue-600">
              {(
                Object.values(data.metrics).reduce((acc, metric) => acc + metric.score, 0) /
                Object.values(data.metrics).length
              ).toFixed(1)}
              %
            </div>
          </div>
          <div>
            <span className="text-gray-600">Std. Deviation:</span>
            <div className="font-semibold text-purple-600">±4.2%</div>
          </div>
        </div>
      </div>
    </div>
  )
}
