"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, MapPin, Building, DollarSign, Bookmark } from "lucide-react"
import type { Job } from "@/lib/types"

interface JobCardProps {
  job: Job
  matchPercentage?: number
  onSave?: (job: Job) => void
  onApply?: (job: Job) => void
}

export function JobCard({ job, matchPercentage, onSave, onApply }: JobCardProps) {
  const handleExternalLink = () => {
    window.open(job.link, "_blank", "noopener,noreferrer")
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg leading-tight mb-1">{job.title}</CardTitle>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Building className="h-4 w-4" />
                {job.company}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {job.location}
              </div>
            </div>
          </div>
          {matchPercentage && (
            <Badge variant="secondary" className="ml-2">
              {matchPercentage}% match
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {job.salary && (
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span>{job.salary}</span>
            </div>
          )}

          <div className="flex gap-2">
            <Button size="sm" onClick={handleExternalLink} className="flex-1">
              <ExternalLink className="h-4 w-4 mr-2" />
              View Job
            </Button>
            <Button variant="outline" size="sm" onClick={() => onSave?.(job)} className="bg-transparent">
              <Bookmark className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
