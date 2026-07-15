"use client"

import { CheckCircle, AlertTriangle, Shield, Award, ChevronRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"
import { Button } from "@/components/ui/button" 

interface AuthenticationResultsProps {
  score: number
}

export default function AuthenticationResults({ score }: AuthenticationResultsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreIcon = (score: number) => {
    if (score >= 90) return <CheckCircle className="h-5 w-5 text-green-600" />
    if (score >= 70) return <AlertTriangle className="h-5 w-5 text-yellow-600" />
    return <AlertTriangle className="h-5 w-5 text-red-600" />
  }

  const getAuthenticationStatus = (score: number) => {
    if (score >= 90)
      return { status: "Authenticated", variant: "default" as const, color: "bg-green-100 text-green-800" }
    if (score >= 70)
      return { status: "Needs Review", variant: "secondary" as const, color: "bg-yellow-100 text-yellow-800" }
    return { status: "Not Authenticated", variant: "destructive" as const, color: "bg-red-100 text-red-800" }
  }

  const authStatus = getAuthenticationStatus(score)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Award className="h-5 w-5" />
          <span>Authentication Results</span>
        </CardTitle>
        <CardDescription>Comprehensive analysis of your jewelry piece</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Overall Score */}
        <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
          <div className="flex items-center justify-center space-x-2 mb-2">
            {getScoreIcon(score)}
            <span className={`text-3xl font-bold ${getScoreColor(score)}`}>{score}%</span>
          </div>
          <Badge className={authStatus.color}>{authStatus.status}</Badge>
        </div>

        {/* Detailed Metrics */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Shape Analysis</span>
              <span className="text-sm font-bold text-green-600">96.2%</span>
            </div>
            <Progress value={96.2} className="h-2" />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Color Matching</span>
              <span className="text-sm font-bold text-green-600">94.8%</span>
            </div>
            <Progress value={94.8} className="h-2" />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Texture Analysis</span>
              <span className="text-sm font-bold text-green-600">92.1%</span>
            </div>
            <Progress value={92.1} className="h-2" />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Defect Detection</span>
              <span className="text-sm font-bold text-yellow-600">87.3%</span>
            </div>
            <Progress value={87.3} className="h-2" />
          </div>
        </div>

        {/* Security Certificate */}
        <Alert>
          <Shield className="h-4 w-4" />
          <AlertDescription>
            <strong>Security Certificate Generated:</strong> This analysis is cryptographically signed and stored on
            blockchain for tamper-proof verification.
          </AlertDescription>
        </Alert>

        {/* Key Findings */}
        <div className="space-y-2">
          <h4 className="font-medium text-gray-900">Key Findings:</h4>
          <ul className="space-y-1 text-sm text-gray-600">
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-3 w-3 text-green-600" />
              <span>Geometric structure matches reference model</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-3 w-3 text-green-600" />
              <span>Material composition verified</span>
            </li>
            <li className="flex items-center space-x-2">
              <AlertTriangle className="h-3 w-3 text-yellow-600" />
              <span>Minor surface scratches detected on band</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle className="h-3 w-3 text-green-600" />
              <span>No signs of tampering or forgery</span>
            </li>
          </ul>
        </div>

        {/* Button to navigate to the comparison page */}
        <div className="pt-4 border-t">
          <Link href="/comparison">
            <Button className="w-full">
              View Detailed Comparison
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
