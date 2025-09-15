"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Upload, FileText, Loader2, X, CheckCircle, AlertCircle } from "lucide-react"
import type { Resume } from "@/lib/types"

interface ResumeUploadProps {
  onResumeUploaded: (resume: Resume) => void
  onCancel: () => void
}

export function ResumeUpload({ onResumeUploaded, onCancel }: ResumeUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState("")
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const validateFile = (file: File): string | null => {
    const maxSize = 10 * 1024 * 1024 // 10MB
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ]

    if (file.size > maxSize) {
      return "File size exceeds 10MB limit"
    }

    if (!allowedTypes.includes(file.type)) {
      return "Invalid file type. Please upload PDF, DOC, DOCX, or TXT files only."
    }

    return null
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const validationError = validateFile(file)
    if (validationError) {
      setError(validationError)
      return
    }

    setIsUploading(true)
    setError("")
    setProgress(0)
    setUploadSuccess(false)

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev
        return prev + Math.random() * 15
      })
    }, 300)

    try {
      const formData = new FormData()
      formData.append("resume", file)

      const response = await fetch("/api/resumes/upload", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || "Failed to upload resume")
      }

      setProgress(100)
      setUploadSuccess(true)
      setTimeout(() => {
        onResumeUploaded(data.data.resume)
      }, 1000)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      clearInterval(progressInterval)
      setTimeout(() => {
        setIsUploading(false)
        setProgress(0)
      }, 1000)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      const validationError = validateFile(file)
      if (validationError) {
        setError(validationError)
        return
      }

      // Simulate file input change
      const event = {
        target: { files: [file] },
      } as React.ChangeEvent<HTMLInputElement>
      handleFileUpload(event)
    }
  }

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5 text-primary" />
            Upload New Resume
          </CardTitle>
          <CardDescription>Add a new resume to your collection for job matching and tailoring</CardDescription>
        </div>
        <Button variant="ghost" size="sm" onClick={onCancel}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            onChange={handleFileUpload}
            className="hidden"
            disabled={isUploading}
          />

          {!isUploading && !uploadSuccess ? (
            <div
              className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-semibold mb-1">Choose Resume File</h3>
              <p className="text-sm text-muted-foreground mb-3">Drag and drop your file here, or click to browse</p>
              <p className="text-xs text-muted-foreground mb-3">Supports PDF, DOC, DOCX, and TXT files up to 10MB</p>
              <Button size="sm">Select File</Button>
            </div>
          ) : uploadSuccess ? (
            <div className="text-center py-6">
              <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-1 text-green-700">Upload Successful!</h3>
              <p className="text-sm text-muted-foreground">Your resume has been processed and is ready for editing.</p>
            </div>
          ) : (
            <div className="text-center py-6">
              <Loader2 className="h-8 w-8 text-primary mx-auto mb-3 animate-spin" />
              <h3 className="font-semibold mb-1">Processing Resume</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Analyzing your resume and extracting key information...
              </p>
              <div className="max-w-xs mx-auto">
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-2">{Math.round(progress)}% complete</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
