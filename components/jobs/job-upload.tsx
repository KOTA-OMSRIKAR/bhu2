"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Upload, FileText, Loader2 } from "lucide-react"
import type { JobAlert } from "@/lib/types"

interface JobUploadProps {
  onJobsReceived: (alerts: JobAlert[]) => void
}

export function JobUpload({ onJobsReceived }: JobUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setError("")
    setProgress(0)

    // Simulate progress for better UX during long API call
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev
        return prev + Math.random() * 10
      })
    }, 5000)

    try {
      const formData = new FormData()
      formData.append("resume", file)

      const response = await fetch("/api/jobs/upload-resume", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || "Failed to get job recommendations")
      }

      setProgress(100)
      onJobsReceived(data.data.alerts)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      clearInterval(progressInterval)
      setIsUploading(false)
      setProgress(0)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2">
          <Upload className="h-6 w-6 text-primary" />
          Get AI Job Recommendations
        </CardTitle>
        <CardDescription>
          Upload your resume to receive personalized job recommendations based on your skills and experience
        </CardDescription>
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

          {!isUploading ? (
            <div
              className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Upload Your Resume</h3>
              <p className="text-sm text-muted-foreground mb-4">Supports PDF, DOC, DOCX, and TXT files up to 10MB</p>
              <Button>Choose File</Button>
            </div>
          ) : (
            <div className="text-center py-8">
              <Loader2 className="h-12 w-12 text-primary mx-auto mb-4 animate-spin" />
              <h3 className="font-semibold mb-2">Analyzing Your Resume</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Our AI is finding the best job matches for you. This may take up to 10 minutes.
              </p>
              <div className="max-w-xs mx-auto">
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-2">{Math.round(progress)}% complete</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
