"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth/auth-provider"
import { Navigation } from "@/components/layout/navigation"
import { ResumeHistory } from "@/components/resumes/resume-history"
import { ResumeUpload } from "@/components/resumes/resume-upload"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import type { Resume } from "@/lib/types"

export default function ResumesPage() {
  const { user } = useAuth()
  const [resumes, setResumes] = useState<Resume[]>([])
  const [loading, setLoading] = useState(true)
  const [showUpload, setShowUpload] = useState(false)

  useEffect(() => {
    if (user) {
      fetchResumes()
    }
  }, [user])

  const fetchResumes = async () => {
    try {
      const response = await fetch("/api/resumes")
      const data = await response.json()
      if (data.success) {
        setResumes(data.data.resumes)
      }
    } catch (error) {
      console.error("Failed to fetch resumes:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleResumeUploaded = (resume: Resume) => {
    setResumes((prev) => [resume, ...prev])
    setShowUpload(false)
  }

  const handleDeleteResume = async (resumeId: string) => {
    try {
      const response = await fetch(`/api/resumes/${resumeId}`, {
        method: "DELETE",
      })
      const data = await response.json()
      if (data.success) {
        setResumes((prev) => prev.filter((r) => r._id !== resumeId))
      }
    } catch (error) {
      console.error("Failed to delete resume:", error)
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-balance mb-2">Resume History</h1>
              <p className="text-muted-foreground">Manage your uploaded resumes and view tailoring history</p>
            </div>
            <Button onClick={() => setShowUpload(true)} className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Upload Resume
            </Button>
          </div>

          {showUpload && (
            <div className="mb-8">
              <ResumeUpload onResumeUploaded={handleResumeUploaded} onCancel={() => setShowUpload(false)} />
            </div>
          )}

          <ResumeHistory resumes={resumes} loading={loading} onDeleteResume={handleDeleteResume} />
        </div>
      </div>
    </div>
  )
}
