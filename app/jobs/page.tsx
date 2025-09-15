"use client"

import { useState } from "react"
import { useAuth } from "@/components/auth/auth-provider"
import { Navigation } from "@/components/layout/navigation"
import { JobUpload } from "@/components/jobs/job-upload"
import { JobRecommendations } from "@/components/jobs/job-recommendations"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import type { JobAlert, Job } from "@/lib/types"

export default function JobsPage() {
  const { user } = useAuth()
  const [jobAlerts, setJobAlerts] = useState<JobAlert[]>([])
  const [showUpload, setShowUpload] = useState(true)

  if (!user) {
    return <div>Loading...</div>
  }

  const handleJobsReceived = (alerts: JobAlert[]) => {
    setJobAlerts(alerts)
    setShowUpload(false)
  }

  const handleSaveJob = (job: Job) => {
    console.log("Saving job:", job)
    // TODO: Implement save job to database
  }

  const handleApplyJob = (job: Job) => {
    console.log("Applying to job:", job)
    // TODO: Implement job application tracking
  }

  const handleStartOver = () => {
    setJobAlerts([])
    setShowUpload(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        {showUpload ? (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-balance mb-2">AI Job Recommendations</h1>
              <p className="text-muted-foreground">
                Upload your resume to get personalized job recommendations powered by AI
              </p>
            </div>
            <JobUpload onJobsReceived={handleJobsReceived} />
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <Button variant="outline" onClick={handleStartOver} className="bg-transparent">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Upload New Resume
              </Button>
            </div>
            <JobRecommendations alerts={jobAlerts} onSaveJob={handleSaveJob} onApplyJob={handleApplyJob} />
          </div>
        )}
      </div>
    </div>
  )
}
