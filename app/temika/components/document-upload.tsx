"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, File, X, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface DocumentUploadProps {
  onUploadComplete?: (files: File[]) => void
  maxFiles?: number
  acceptedFileTypes?: string
  className?: string
}

export function DocumentUpload({
  onUploadComplete,
  maxFiles = 5,
  acceptedFileTypes = ".pdf,.docx,.txt,.md",
  className,
}: DocumentUploadProps) {
  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({})
  const [uploadStatus, setUploadStatus] = useState<Record<string, "idle" | "uploading" | "success" | "error">>({})
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      if (files.length + newFiles.length <= maxFiles) {
        addFiles(newFiles)
      }
    }
  }

  const addFiles = (newFiles: File[]) => {
    // Initialize progress and status for new files
    const newProgress = { ...uploadProgress }
    const newStatus = { ...uploadStatus }

    newFiles.forEach((file) => {
      newProgress[file.name] = 0
      newStatus[file.name] = "idle"
    })

    setUploadProgress(newProgress)
    setUploadStatus(newStatus)
    setFiles((prev) => [...prev, ...newFiles])

    // Simulate upload for each file
    newFiles.forEach((file) => simulateUpload(file))
  }

  const simulateUpload = (file: File) => {
    setUploadStatus((prev) => ({ ...prev, [file.name]: "uploading" }))

    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 10
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        setUploadStatus((prev) => ({ ...prev, [file.name]: "success" }))

        // Check if all files are uploaded
        const allUploaded = Object.values(uploadStatus).every((status) => status === "success" || status === "error")

        if (allUploaded && onUploadComplete) {
          onUploadComplete(files)
        }
      }
      setUploadProgress((prev) => ({ ...prev, [file.name]: progress }))
    }, 200)
  }

  const removeFile = (fileName: string) => {
    setFiles((prev) => prev.filter((file) => file.name !== fileName))

    // Remove from progress and status
    const newProgress = { ...uploadProgress }
    const newStatus = { ...uploadStatus }
    delete newProgress[fileName]
    delete newStatus[fileName]

    setUploadProgress(newProgress)
    setUploadStatus(newStatus)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    if (e.dataTransfer.files) {
      const newFiles = Array.from(e.dataTransfer.files)
      if (files.length + newFiles.length <= maxFiles) {
        addFiles(newFiles)
      }
    }
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div
        className={cn(
          "border-2 border-dashed rounded-lg p-6 text-center transition-colors",
          isDragging ? "border-pink-500 bg-pink-500/10" : "border-gray-600 hover:border-gray-500",
          "cursor-pointer",
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          multiple
          accept={acceptedFileTypes}
        />
        <Upload className="h-10 w-10 mx-auto text-gray-400 mb-2" />
        <p className="text-sm font-medium text-white mb-1">Drag and drop files here or click to browse</p>
        <p className="text-xs text-gray-400">
          Supports {acceptedFileTypes.split(",").join(", ")} (Max {maxFiles} files)
        </p>
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-white">Uploaded Files</h3>
          <div className="space-y-2">
            {files.map((file) => (
              <div key={file.name} className="bg-gray-700 rounded-md p-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <File className="h-4 w-4 text-gray-400 mr-2" />
                    <div>
                      <p className="text-sm font-medium text-white truncate max-w-[200px]">{file.name}</p>
                      <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 rounded-full"
                    onClick={(e) => {
                      e.stopPropagation()
                      removeFile(file.name)
                    }}
                  >
                    <X className="h-3 w-3 text-gray-400" />
                  </Button>
                </div>
                <div className="mt-2">
                  <div className="flex items-center justify-between mb-1">
                    <Progress value={uploadProgress[file.name] || 0} className="h-1 flex-1" />
                    <span className="text-xs text-gray-400 ml-2">{Math.round(uploadProgress[file.name] || 0)}%</span>
                  </div>
                  <div className="flex items-center">
                    {uploadStatus[file.name] === "uploading" && <p className="text-xs text-gray-400">Uploading...</p>}
                    {uploadStatus[file.name] === "success" && (
                      <p className="text-xs text-green-500 flex items-center">
                        <Check className="h-3 w-3 mr-1" /> Upload complete
                      </p>
                    )}
                    {uploadStatus[file.name] === "error" && (
                      <p className="text-xs text-red-500 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" /> Upload failed
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
