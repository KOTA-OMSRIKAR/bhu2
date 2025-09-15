"use client"

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { JobCard } from "./job-card"
import { Target, Lightbulb } from "lucide-react"
import type { JobAlert, Job } from "@/lib/types"

interface JobRecommendationsProps {
  alerts: JobAlert[]
  onSaveJob?: (job: Job) => void
  onApplyJob?: (job: Job) => void
}

export function JobRecommendations({ alerts, onSaveJob, onApplyJob }: JobRecommendationsProps) {
  if (!alerts || alerts.length === 0) {
    return null
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Your Personalized Job Recommendations</h2>
        <p className="text-muted-foreground">
          Based on your resume analysis, here are the best job matches for your skills and experience.
        </p>
      </div>

      {alerts.map((alert, alertIndex) => (
        <div key={alertIndex} className="space-y-4">
          {/* Role Header */}
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="flex items-center gap-2 mb-2">
                    {alert.role}
                    <Badge variant="secondary">{alert.jobs.length} jobs found</Badge>
                  </CardTitle>
                  <div className="flex items-start gap-2">
                    <Lightbulb className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <CardDescription className="text-sm leading-relaxed">{alert.reason}</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Job Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {alert.jobs.map((job, jobIndex) => (
              <JobCard
                key={jobIndex}
                job={job}
                matchPercentage={95 - jobIndex * 5} // Mock match percentage
                onSave={onSaveJob}
                onApply={onApplyJob}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
