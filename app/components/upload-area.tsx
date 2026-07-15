"use client"

import { useCallback, useState } from "react"
import { useDropzone } from "react-dropzone"
import { Upload, ImageIcon, Video, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

interface UploadAreaProps {
  onFileUpload: (files: File[]) => void
  onUploadComplete?: (modelId: string) => void
  userId: string
}

export default function UploadArea({ onFileUpload, onUploadComplete, userId }: UploadAreaProps) {
  const [files, setFiles] = useState<File[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const { toast } = useToast()

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".webp"],
      "video/*": [".mp4", ".mov", ".avi"],
    },
    maxSize: 100 * 1024 * 1024, 
  })

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setIsUploading(true)
    onFileUpload(files)

    try {
      
      const filePromises = files.map(async (file) => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader()
          reader.onload = () => resolve(reader.result as string)
          reader.readAsDataURL(file)
        })
      })

      const base64Files = await Promise.all(filePromises)

      
      const response = await fetch("/api/models", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          name: `Jewelry Model - ${new Date().toLocaleDateString()}`,
          originalImages: base64Files,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create model")
      }

      const result = await response.json()

      
      const processResponse = await fetch(`/api/models/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          modelId: result.modelId,
          images: base64Files,
        }),
      })

      if (!processResponse.ok) {
        throw new Error("Failed to start processing")
      }

      toast({
        title: "Upload Successful",
        description: "Your jewelry images have been uploaded and processing has started.",
      })

      onUploadComplete?.(result.modelId)
      setFiles([])
    } catch (error) {
      console.error("Upload error:", error)
      toast({
        title: "Upload Failed",
        description: "There was an error uploading your files. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive ? "border-blue-500 bg-blue-50 dark:bg-blue-950" : "border-gray-300 hover:border-gray-400"
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        {isDragActive ? (
          <p className="text-blue-600 font-medium">Drop the files here...</p>
        ) : (
          <div>
            <p className="text-gray-600 dark:text-gray-400 font-medium mb-2">
              Drag & drop jewelry images or videos here
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">or click to select files (Max 100MB each)</p>
            <p className="text-xs text-gray-400 mt-2">Supports: JPEG, PNG, WebP, MP4, MOV, AVI</p>
          </div>
        )}
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium text-gray-900 dark:text-white">Selected Files:</h4>
          {files.map((file, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-800 rounded-lg">
              <div className="flex items-center space-x-3">
                {file.type.startsWith("video/") ? (
                  <Video className="h-5 w-5 text-blue-600" />
                ) : (
                  <ImageIcon className="h-5 w-5 text-green-600" />
                )}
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
                disabled={isUploading}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button onClick={handleUpload} className="w-full mt-4" disabled={isUploading}>
            {isUploading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Starting Authentication Process...
              </>
            ) : (
              "Start Authentication Process"
            )}
          </Button>
        </div>
      )}
    </div>
  )
}
