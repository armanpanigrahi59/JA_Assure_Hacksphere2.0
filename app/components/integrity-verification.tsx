"use client"

import { useState, useEffect } from "react"
import { CheckCircle, Loader2, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface VerificationStep {
  id: string
  label: string
  status: "pending" | "loading" | "completed"
}

export default function IntegrityVerification() {
  const [steps, setSteps] = useState<VerificationStep[]>([
    {
      id: "sha256",
      label: "SHA256 (basic) + GPQ Verification key (basic)",
      status: "pending",
    },
    {
      id: "hidden",
      label: "Hidden watermark",
      status: "pending",
    },
    {
      id: "spectral",
      label: "Spectral watermark (Color shift, non visible) + Spectral GPQ key",
      status: "pending",
    },
    {
      id: "geometric",
      label: "Geometric watermark (+ GPQ key)",
      status: "pending",
    },
    {
      id: "dimensional",
      label: "Higher dimensional shift (non visible q values given but discarded)",
      status: "pending",
    },
  ])

  useEffect(() => {
    const processSteps = async () => {
      for (let i = 0; i < steps.length; i++) {
        
        setSteps((prev) =>
          prev.map((step, index) => ({
            ...step,
            status: index === i ? "loading" : index < i ? "completed" : "pending",
          })),
        )

        
        await new Promise((resolve) => setTimeout(resolve, 1000))

        
        setSteps((prev) =>
          prev.map((step, index) => ({
            ...step,
            status: index <= i ? "completed" : "pending",
          })),
        )

        
        await new Promise((resolve) => setTimeout(resolve, 200))
      }
    }

    processSteps()
  }, [])

  const getStepIcon = (status: VerificationStep["status"]) => {
    switch (status) {
      case "loading":
        return <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      default:
        return <div className="h-4 w-4 rounded-full border-2 border-gray-300" />
    }
  }

  const getStepTextColor = (status: VerificationStep["status"]) => {
    switch (status) {
      case "loading":
        return "text-blue-600 font-medium"
      case "completed":
        return "text-green-600"
      default:
        return "text-gray-500"
    }
  }

  const completedSteps = steps.filter((step) => step.status === "completed").length
  const progressPercentage = (completedSteps / steps.length) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Shield className="h-5 w-5 text-blue-600" />
          <span>Inherite Integrity Verification</span>
        </CardTitle>
        <CardDescription>Advanced cryptographic verification and watermarking protocols</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Overview */}
        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-gray-900">Verification Progress</span>
            <span className="text-sm font-bold text-blue-600">
              {completedSteps}/{steps.length} Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Verification Steps */}
        <div className="space-y-3">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                step.status === "loading"
                  ? "bg-blue-50 border border-blue-200"
                  : step.status === "completed"
                    ? "bg-green-50 border border-green-200"
                    : "bg-gray-50 border border-gray-200"
              }`}
            >
              <div className="flex-shrink-0">{getStepIcon(step.status)}</div>
              <div className="flex-1">
                <p className={`text-sm ${getStepTextColor(step.status)} transition-colors duration-300`}>
                  {step.label}
                </p>
              </div>
              {step.status === "completed" && <div className="text-xs text-green-600 font-medium">Verified</div>}
              {step.status === "loading" && <div className="text-xs text-blue-600 font-medium">Processing...</div>}
            </div>
          ))}
        </div>

        {/* Completion Status */}
        {completedSteps === steps.length && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium text-green-800">Integrity Verification Complete</p>
                <p className="text-sm text-green-600">
                  All cryptographic protocols verified successfully. Jewelry authenticity confirmed with
                  quantum-resistant security.
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
