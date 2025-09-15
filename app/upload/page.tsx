"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Upload, FileText, Link2, ArrowRight, Loader2, CheckCircle } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"

export default function UploadPage() {
  const router = useRouter()
  const { user } = useAuth()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [file, setFile] = useState<File | null>(null)
  const [jobUrl, setJobUrl] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadComplete, setUploadComplete] = useState(false)
  const [error, setError] = useState("")

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setError("")
    }
  }

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const droppedFile = event.dataTransfer.files[0]
    if (droppedFile) {
      setFile(droppedFile)
      setError("")
    }
  }

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
  }

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a resume file")
      return
    }

    if (!user) {
      router.push("/auth")
      return
    }

    setIsUploading(true)
    setError("")
    setUploadProgress(0)

    try {
      const formData = new FormData()
      formData.append("file", file)

      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) return prev
          return prev + Math.random() * 15
        })
      }, 200)

      const response = await fetch("/api/resumes/upload", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      clearInterval(progressInterval)
      setUploadProgress(100)

      if (data.success) {
        setUploadComplete(true)

        // Redirect to editor with the uploaded content
        setTimeout(() => {
          router.push(`/editor?content=${encodeURIComponent(data.data.content)}&jobUrl=${encodeURIComponent(jobUrl)}`)
        }, 1500)
      } else {
        throw new Error(data.error || "Upload failed")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed")
      setUploadProgress(0)
    } finally {
      setIsUploading(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle>Sign In Required</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-4">Please sign in to upload and optimize your resume.</p>
            <Button onClick={() => router.push("/auth")} className="w-full">
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Start Optimizing Your Resume</h1>
            <p className="text-lg text-muted-foreground">
              Upload your current resume and provide the job details. Our AI will handle the rest.
            </p>
          </div>

          {uploadComplete ? (
            <Card className="max-w-md mx-auto">
              <CardContent className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Upload Complete!</h3>
                <p className="text-muted-foreground mb-4">Redirecting you to the resume editor...</p>
                <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full mx-auto"></div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Upload Resume Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Upload className="h-5 w-5" />
                    Upload Resume
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={handleFileSelect}
                    className="hidden"
                  />

                  <div
                    className="border-2 border-dashed border-border rounded-lg p-8 text-center bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                  >
                    {file ? (
                      <div>
                        <FileText className="h-12 w-12 text-primary mx-auto mb-4" />
                        <p className="text-lg font-medium mb-2">{file.name}</p>
                        <p className="text-sm text-muted-foreground mb-4">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        <Button variant="outline" size="sm">
                          Change File
                        </Button>
                      </div>
                    ) : (
                      <div>
                        <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-lg font-medium mb-2">Drop your resume here</p>
                        <p className="text-sm text-muted-foreground mb-4">or click to browse files</p>
                        <p className="text-xs text-muted-foreground">Supports PDF and DOCX files</p>
                      </div>
                    )}
                  </div>

                  {isUploading && (
                    <div className="mt-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span className="text-sm">Uploading and processing...</span>
                      </div>
                      <Progress value={uploadProgress} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">{Math.round(uploadProgress)}% complete</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Job Details Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-secondary">
                    <Link2 className="h-5 w-5" />
                    Job Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="jobUrl">Job Posting URL</Label>
                    <Input
                      id="jobUrl"
                      type="url"
                      placeholder="https://company.com/job-posting"
                      value={jobUrl}
                      onChange={(e) => setJobUrl(e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  <p className="text-sm text-muted-foreground">
                    We'll automatically extract the job requirements and tailor your resume accordingly.
                  </p>

                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">What happens next?</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• AI analyzes your resume content</li>
                      <li>• Extracts job requirements from URL</li>
                      <li>• Suggests optimizations for ATS</li>
                      <li>• Provides keyword recommendations</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {error && (
            <div className="mt-6 bg-destructive/10 border border-destructive/20 rounded-lg p-4 max-w-2xl mx-auto">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {!uploadComplete && (
            <div className="text-center mt-8">
              <Button onClick={handleUpload} size="lg" disabled={!file || isUploading} className="px-8 py-4 text-lg">
                {isUploading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Start Optimization
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
