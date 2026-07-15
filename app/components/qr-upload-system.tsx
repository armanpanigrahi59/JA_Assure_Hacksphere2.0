"use client"

import { useState, useEffect, useCallback } from "react"
import { QrCode, Smartphone, Upload, RefreshCw, CheckCircle, AlertCircle, X, ImageIcon } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useDropzone } from "react-dropzone"

interface QRUploadSystemProps {
  onFileUpload: (files: File[]) => void
  onModelLoaded?: (modelUrl: string) => void
}

export default function QRUploadSystem({ onFileUpload, onModelLoaded }: QRUploadSystemProps) {
  const [sessionId] = useState(() => Math.random().toString(36).substring(2, 15))
  const [qrCode, setQrCode] = useState("")
  const [uploadStatus, setUploadStatus] = useState<"waiting" | "connected" | "uploading" | "completed">("waiting")
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [manualFiles, setManualFiles] = useState<File[]>([])

  
  useEffect(() => {
    const baseUrl = typeof window !== "undefined" ? window.location.origin : ""
    const uploadUrl = `${baseUrl}/mobile-upload?session=${sessionId}`

    
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(uploadUrl)}`
    setQrCode(qrCodeUrl)
  }, [sessionId])

  
  const simulateUpload = () => {
    
    if (confirm("Do you want to upload your own file? Click OK to open file dialog or Cancel to use a sample image.")) {
      setIsDialogOpen(true);
    } else {
      simulateUploadWithMockData();
    }
  }

  const simulateUploadWithMockData = async () => {
    setUploadStatus("connected")

    setTimeout(() => {
      setUploadStatus("uploading")
    }, 1000)

    
    
    try {
      const sampleImageUrl = "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8cmluZ3xlbnwwfHwwfHw%3D&w=1000&q=80";
      
      console.log("Sending request to convert from URL:", sampleImageUrl)
      
      const response = await fetch('http://localhost:5000/api/convertFromUrl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageUrl: sampleImageUrl
        })
      });
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error("Server responded with:", response.status, errorText)
        throw new Error(`Error converting image from URL: ${response.status} ${errorText || response.statusText}`);
      }
      
      const result = await response.json();
      console.log("Server response:", result)
      
      if (result.error) {
        throw new Error(result.error);
      }
      
      setUploadStatus("completed");
      
      
      const mockFiles = [
        new File([""], "jewelry-front.jpg", { type: "image/jpeg" })
      ];
      
      setUploadedFiles(mockFiles);
      onFileUpload(mockFiles);
      
      
      if (result.model_filename) {
        const modelUrl = `http://localhost:5000/api/models/${result.model_filename}`;
        console.log("Model URL generated:", modelUrl)
        
        
        localStorage.setItem('jewelryModelUrl', modelUrl);
        
        
        if (onModelLoaded) {
          onModelLoaded(modelUrl);
        }
      }
    } catch (error) {
      console.error("Error in simulate upload:", error);
      alert(`Error simulating upload: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setUploadStatus("waiting");
    }
  }

  const resetSession = () => {
    setUploadStatus("waiting")
    setUploadedFiles([])
  }
  
  const onDrop = useCallback((acceptedFiles: File[]) => {
    setManualFiles((prev) => [...prev, ...acceptedFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".webp"],
    },
    maxSize: 50 * 1024 * 1024, 
  })

  const removeFile = (index: number) => {
    setManualFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleManualUpload = async () => {
    if (manualFiles.length === 0) return
    
    setIsDialogOpen(false)
    setUploadStatus("connected")
    
    try {
      
      const formData = new FormData()
      
      
      
      formData.append('file', manualFiles[0])
      
      
      setUploadStatus("uploading")
      
      console.log("Uploading file:", manualFiles[0].name, "size:", manualFiles[0].size)
      
      
      const response = await fetch('http://localhost:5000/api/convert', {
        method: 'POST',
        
        
        body: formData
      })
      
      if (!response.ok) {
        
        const errorText = await response.text()
        console.error("Server responded with:", response.status, errorText)
        throw new Error(`Error uploading file: ${response.status} ${errorText || response.statusText}`)
      }
      
      const result = await response.json()
      console.log("Server response:", result)
      
      if (result.error) {
        throw new Error(result.error)
      }
      
      
      setUploadStatus("completed")
      setUploadedFiles(manualFiles)
      
      
      onFileUpload(manualFiles)
      
      
      if (result.model_filename) {
        
        const modelUrl = `http://localhost:5000/api/models/${result.model_filename}`
        
        console.log("Model URL generated:", modelUrl)
        
        
        localStorage.setItem('jewelryModelUrl', modelUrl);
        
        
        if (onModelLoaded) {
          onModelLoaded(modelUrl);
        }
        
        
        if (window.parent && window.parent.postMessage) {
          window.parent.postMessage({ 
            type: 'MODEL_LOADED',
            modelUrl: modelUrl 
          }, '*')
        }
        
        
        setManualFiles([])
      }
    } catch (error) {
      console.error("Error uploading file:", error)
      alert(`Error uploading file: ${error instanceof Error ? error.message : 'Unknown error'}`)
      setUploadStatus("waiting")
    }
  }

  const getStatusIcon = () => {
    switch (uploadStatus) {
      case "connected":
        return <Smartphone className="h-5 w-5 text-blue-600" />
      case "uploading":
        return <Upload className="h-5 w-5 text-orange-600" />
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      default:
        return <QrCode className="h-5 w-5 text-gray-600" />
    }
  }

  const getStatusMessage = () => {
    switch (uploadStatus) {
      case "connected":
        return "Device connected! Ready to receive photos"
      case "uploading":
        return "Receiving photos from your device..."
      case "completed":
        return "Photos received successfully!"
      default:
        return "Scan QR code with your mobile device"
    }
  }

  const getStatusBadge = () => {
    switch (uploadStatus) {
      case "connected":
        return <Badge className="bg-blue-100 text-blue-800">Connected</Badge>
      case "uploading":
        return <Badge className="bg-orange-100 text-orange-800">Uploading</Badge>
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Complete</Badge>
      default:
        return <Badge variant="outline">Waiting</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <QrCode className="h-5 w-5" />
            <span>Mobile Photo Upload</span>
          </CardTitle>
          <CardDescription>
            Scan the QR code with your mobile device to upload high-quality jewelry photos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center space-y-6">
            {/* QR Code Display */}
            <div className="relative">
              <div className="p-4 bg-white border-2 border-gray-200 rounded-lg shadow-sm">
                {qrCode ? (
                  <img src={qrCode || "/placeholder.svg"} alt="QR Code for mobile upload" className="w-48 h-48" />
                ) : (
                  <div className="w-48 h-48 bg-gray-100 flex items-center justify-center">
                    <QrCode className="h-12 w-12 text-gray-400" />
                  </div>
                )}
              </div>

              {/* Status overlay */}
              {uploadStatus !== "waiting" && (
                <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                  <div className="bg-white rounded-lg p-4 text-center">
                    {getStatusIcon()}
                    <p className="text-sm font-medium mt-2">{getStatusMessage()}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Status Information */}
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center space-x-2">
                {getStatusIcon()}
                <span className="font-medium">{getStatusMessage()}</span>
                {getStatusBadge()}
              </div>

              {uploadStatus === "waiting" && (
                <p className="text-sm text-gray-600">Open your camera app and scan the QR code above</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              {uploadStatus === "waiting" && (
                <Button onClick={simulateUpload} className="bg-blue-600 hover:bg-blue-700">
                  <Smartphone className="h-4 w-4 mr-2" />
                  Simulate Mobile Upload
                </Button>
              )}

              {uploadStatus === "completed" && (
                <Button onClick={resetSession} variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Upload More Photos
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">How to Upload Photos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-medium">Scan QR Code</p>
                <p className="text-sm text-gray-600">Use your phone's camera to scan the QR code above</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-medium">Take Photos</p>
                <p className="text-sm text-gray-600">Capture multiple angles of your jewelry piece</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-medium">Upload & Analyze</p>
                <p className="text-sm text-gray-600">Photos will be automatically processed for authentication</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Photo Tips */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          <strong>Photography Tips:</strong> Use good lighting, capture multiple angles (front, side, back), ensure
          jewelry fills most of the frame, and avoid reflective surfaces that cause glare.
        </AlertDescription>
      </Alert>

      {/* Uploaded Files Display */}
      {uploadedFiles.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Uploaded Photos</CardTitle>
            <CardDescription>Photos received from your mobile device</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {uploadedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 bg-green-50 border border-green-200 rounded-lg"
                >
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div className="flex-1">
                    <p className="font-medium text-green-800">{file.name}</p>
                    <p className="text-sm text-green-600">
                      {file.type} • {(file.size / 1024 / 1024 || 2.4).toFixed(1)} MB
                    </p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Received</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Manual Upload Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Manual File Upload</DialogTitle>
            <DialogDescription>
              Upload jewelry photos from your desktop device
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Dropzone */}
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400"
              }`}
            >
              <input {...getInputProps()} />
              <Upload className="h-10 w-10 text-gray-400 mx-auto mb-4" />
              {isDragActive ? (
                <p className="text-blue-600 font-medium">Drop the photos here...</p>
              ) : (
                <div>
                  <p className="text-gray-600 font-medium mb-2">
                    Drag & drop jewelry photos here
                  </p>
                  <p className="text-sm text-gray-500">or click to select files</p>
                </div>
              )}
            </div>
            
            {/* Selected Files */}
            {manualFiles.length > 0 && (
              <div className="space-y-2 mt-4">
                <h4 className="font-medium text-gray-900">Selected Photos:</h4>
                {manualFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <ImageIcon className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-sm">{file.name}</p>
                        <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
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
            )}
            
            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleManualUpload} 
                disabled={manualFiles.length === 0}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Photos
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
