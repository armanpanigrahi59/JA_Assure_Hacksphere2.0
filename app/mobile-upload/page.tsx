"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Upload, Camera, CheckCircle, X, Send } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function MobileUploadPage() {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadComplete, setUploadComplete] = useState(false)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setUploadedFiles((prev) => [...prev, ...acceptedFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".webp"],
    },
    maxSize: 50 * 1024 * 1024, 
  })

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleUpload = () => {
    setIsUploading(true)

    
    setTimeout(() => {
      setIsUploading(false)
      setUploadComplete(true)
    }, 3000)
  }

  const capturePhoto = () => {
    
    const input = document.createElement("input")
    input.type = "file"
    input.accept = "image/*"
    input.capture = "environment"
    input.onchange = (e) => {
      const files = (e.target as HTMLInputElement).files
      if (files) {
        setUploadedFiles((prev) => [...prev, ...Array.from(files)])
      }
    }
    input.click()
  }

  if (uploadComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
        <div className="max-w-md mx-auto pt-20">
          <Card>
            <CardContent className="pt-6 text-center">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload Complete!</h2>
              <p className="text-gray-600 mb-6">
                Your photos have been sent to the authentication system. You can now return to your computer to view the
                results.
              </p>
              <Button onClick={() => window.close()} className="w-full">
                Close Window
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-6 pt-8">
          <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full w-fit mx-auto mb-4">
            <Camera className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Upload Jewelry Photos</h1>
          <p className="text-gray-600">Take or select photos of your jewelry piece</p>
        </div>

        {/* Upload Area */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400"
              }`}
            >
              <input {...getInputProps()} />
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              {isDragActive ? (
                <p className="text-blue-600 font-medium">Drop the photos here...</p>
              ) : (
                <div>
                  <p className="text-gray-600 font-medium mb-2">Tap to select photos</p>
                  <p className="text-sm text-gray-500">or drag and drop here</p>
                </div>
              )}
            </div>

            <div className="mt-4">
              <Button onClick={capturePhoto} className="w-full bg-transparent" variant="outline">
                <Camera className="h-4 w-4 mr-2" />
                Take Photo with Camera
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Photo Tips */}
        <Alert className="mb-6">
          <Camera className="h-4 w-4" />
          <AlertDescription>
            <strong>Tips:</strong> Take photos from multiple angles (front, side, back). Use good lighting and ensure
            the jewelry fills most of the frame.
          </AlertDescription>
        </Alert>

        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Selected Photos ({uploadedFiles.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Camera className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{file.name}</p>
                      <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(1)} MB</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Upload Button */}
        {uploadedFiles.length > 0 && (
          <Button onClick={handleUpload} className="w-full mb-6" disabled={isUploading} size="lg">
            {isUploading ? (
              <>
                <Upload className="h-4 w-4 mr-2 animate-spin" />
                Uploading Photos...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Send Photos ({uploadedFiles.length})
              </>
            )}
          </Button>
        )}

        {/* Status */}
        <div className="text-center">
          <Badge variant="outline" className="text-blue-700 border-blue-200">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
            Connected to JewelAuth AI
          </Badge>
        </div>
      </div>
    </div>
  )
}
